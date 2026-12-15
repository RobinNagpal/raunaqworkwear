locals {
  bucket_name = replace(var.domain_name, ".", "-")
  www         = "www.${var.domain_name}"
  aliases     = var.manage_dns ? [var.domain_name, local.www] : []
}

# ---------------------------------------------------------------- S3 (private)

resource "aws_s3_bucket" "site" {
  bucket = "${local.bucket_name}-site"
}

resource "aws_s3_bucket_public_access_block" "site" {
  bucket                  = aws_s3_bucket.site.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_ownership_controls" "site" {
  bucket = aws_s3_bucket.site.id
  rule {
    object_ownership = "BucketOwnerEnforced"
  }
}

resource "aws_s3_bucket_server_side_encryption_configuration" "site" {
  bucket = aws_s3_bucket.site.id
  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

# Only this CloudFront distribution may read the bucket.
data "aws_iam_policy_document" "site" {
  statement {
    actions   = ["s3:GetObject"]
    resources = ["${aws_s3_bucket.site.arn}/*"]
    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }
    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"
      values   = [aws_cloudfront_distribution.site.arn]
    }
  }
}

resource "aws_s3_bucket_policy" "site" {
  bucket     = aws_s3_bucket.site.id
  policy     = data.aws_iam_policy_document.site.json
  depends_on = [aws_s3_bucket_public_access_block.site]
}

# ---------------------------------------------------------------- DNS + TLS

resource "aws_route53_zone" "site" {
  count = var.manage_dns ? 1 : 0
  name  = var.domain_name
}

resource "aws_acm_certificate" "site" {
  count                     = var.manage_dns ? 1 : 0
  provider                  = aws.us_east_1
  domain_name               = var.domain_name
  subject_alternative_names = [local.www]
  validation_method         = "DNS"
  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_route53_record" "cert_validation" {
  for_each = var.manage_dns ? {
    for o in aws_acm_certificate.site[0].domain_validation_options : o.domain_name => o
  } : {}
  zone_id         = aws_route53_zone.site[0].zone_id
  name            = each.value.resource_record_name
  type            = each.value.resource_record_type
  records         = [each.value.resource_record_value]
  ttl             = 300
  allow_overwrite = true
}

# Waits until the registrar points at the Route 53 name servers and ACM sees the records.
resource "aws_acm_certificate_validation" "site" {
  count                   = var.manage_dns ? 1 : 0
  provider                = aws.us_east_1
  certificate_arn         = aws_acm_certificate.site[0].arn
  validation_record_fqdns = [for r in aws_route53_record.cert_validation : r.fqdn]
}

resource "aws_route53_record" "alias" {
  for_each = var.manage_dns ? toset(flatten([for n in local.aliases : ["${n}|A", "${n}|AAAA"]])) : toset([])
  zone_id  = aws_route53_zone.site[0].zone_id
  name     = split("|", each.value)[0]
  type     = split("|", each.value)[1]
  alias {
    name                   = aws_cloudfront_distribution.site.domain_name
    zone_id                = aws_cloudfront_distribution.site.hosted_zone_id
    evaluate_target_health = false
  }
}

# ---------------------------------------------------------------- CloudFront

resource "aws_cloudfront_origin_access_control" "site" {
  name                              = "${local.bucket_name}-oac"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

# Maps /about/ to /about/index.html, adds the trailing slash to /about, and sends
# www to the apex domain. CloudFront Functions cost a fraction of Lambda@Edge.
resource "aws_cloudfront_function" "rewrite" {
  name    = "${local.bucket_name}-rewrite"
  runtime = "cloudfront-js-2.0"
  publish = true

  code = templatefile("${path.module}/rewrite.js", {
    www_host  = local.www
    apex_host = var.domain_name
  })
}

data "aws_cloudfront_cache_policy" "optimized" {
  name = "Managed-CachingOptimized"
}

data "aws_cloudfront_response_headers_policy" "security" {
  name = "Managed-SecurityHeadersPolicy"
}

resource "aws_cloudfront_distribution" "site" {
  enabled             = true
  is_ipv6_enabled     = true
  http_version        = "http2and3"
  comment             = var.domain_name
  default_root_object = "index.html"
  price_class         = var.price_class
  aliases             = local.aliases

  origin {
    origin_id                = "s3"
    domain_name              = aws_s3_bucket.site.bucket_regional_domain_name
    origin_access_control_id = aws_cloudfront_origin_access_control.site.id
  }

  default_cache_behavior {
    target_origin_id           = "s3"
    viewer_protocol_policy     = "redirect-to-https"
    allowed_methods            = ["GET", "HEAD"]
    cached_methods             = ["GET", "HEAD"]
    compress                   = true
    cache_policy_id            = data.aws_cloudfront_cache_policy.optimized.id
    response_headers_policy_id = data.aws_cloudfront_response_headers_policy.security.id

    function_association {
      event_type   = "viewer-request"
      function_arn = aws_cloudfront_function.rewrite.arn
    }
  }

  # Without s3:ListBucket a missing key is a 403; show the site's 404 page for both.
  custom_error_response {
    error_code            = 403
    response_code         = 404
    response_page_path    = "/404.html"
    error_caching_min_ttl = 60
  }
  custom_error_response {
    error_code            = 404
    response_code         = 404
    response_page_path    = "/404.html"
    error_caching_min_ttl = 60
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = !var.manage_dns
    acm_certificate_arn            = var.manage_dns ? aws_acm_certificate_validation.site[0].certificate_arn : null
    ssl_support_method             = var.manage_dns ? "sni-only" : null
    minimum_protocol_version       = var.manage_dns ? "TLSv1.2_2021" : null
  }
}

# Site verification TXT records (Google Search Console, and any later ones such as Bing),
# all on the apex domain, which can hold only one TXT record set.
resource "aws_route53_record" "verification" {
  count   = var.manage_dns && length(var.site_verification_txt) > 0 ? 1 : 0
  zone_id = aws_route53_zone.site[0].zone_id
  name    = var.domain_name
  type    = "TXT"
  ttl     = 300
  records = var.site_verification_txt
}
