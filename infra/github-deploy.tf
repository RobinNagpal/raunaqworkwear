# Lets the GitHub Actions workflow deploy with short-lived credentials (OIDC) instead
# of storing AWS access keys in GitHub. The role can only write this bucket and
# invalidate this distribution.

resource "aws_iam_openid_connect_provider" "github" {
  count          = var.github_repository != "" && var.create_github_oidc_provider ? 1 : 0
  url            = "https://token.actions.githubusercontent.com"
  client_id_list = ["sts.amazonaws.com"]
}

data "aws_caller_identity" "current" {}

locals {
  github_oidc_arn = "arn:aws:iam::${data.aws_caller_identity.current.account_id}:oidc-provider/token.actions.githubusercontent.com"
}

data "aws_iam_policy_document" "deploy_trust" {
  statement {
    actions = ["sts:AssumeRoleWithWebIdentity"]
    principals {
      type        = "Federated"
      identifiers = [local.github_oidc_arn]
    }
    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }
    condition {
      test     = "StringLike"
      variable = "token.actions.githubusercontent.com:sub"
      # The repository sends its immutable subject (owner@id/repo@id), so accept that as
      # well as the plain owner/repo form.
      values = compact([
        "repo:${var.github_repository}:ref:refs/heads/main",
        var.github_immutable_subject_prefix != "" ? "${var.github_immutable_subject_prefix}:ref:refs/heads/main" : "",
      ])
    }
  }
}

resource "aws_iam_role" "deploy" {
  count              = var.github_repository != "" ? 1 : 0
  name               = "${local.bucket_name}-github-deploy"
  assume_role_policy = data.aws_iam_policy_document.deploy_trust.json
  depends_on         = [aws_iam_openid_connect_provider.github]
}

data "aws_iam_policy_document" "deploy" {
  statement {
    actions   = ["s3:ListBucket"]
    resources = [aws_s3_bucket.site.arn]
  }
  statement {
    actions   = ["s3:PutObject", "s3:DeleteObject", "s3:GetObject"]
    resources = ["${aws_s3_bucket.site.arn}/*"]
  }
  statement {
    actions   = ["cloudfront:CreateInvalidation"]
    resources = [aws_cloudfront_distribution.site.arn]
  }
}

resource "aws_iam_role_policy" "deploy" {
  count  = var.github_repository != "" ? 1 : 0
  role   = aws_iam_role.deploy[0].id
  policy = data.aws_iam_policy_document.deploy.json
}
