output "bucket" {
  value = aws_s3_bucket.site.bucket
}

output "cloudfront_distribution_id" {
  value = aws_cloudfront_distribution.site.id
}

output "cloudfront_domain" {
  value = aws_cloudfront_distribution.site.domain_name
}

output "name_servers" {
  description = "Set these as the domain's name servers at the registrar."
  value       = var.manage_dns ? aws_route53_zone.site[0].name_servers : []
}

output "deploy_role_arn" {
  description = "Save as the AWS_ROLE_ARN repository variable in GitHub."
  value       = var.github_repository != "" ? aws_iam_role.deploy[0].arn : ""
}
