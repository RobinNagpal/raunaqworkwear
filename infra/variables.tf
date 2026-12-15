variable "aws_region" {
  description = "Region for the S3 bucket. Mumbai is closest to the business."
  type        = string
  default     = "ap-south-1"
}

variable "domain_name" {
  description = "Apex domain of the site. www.<domain> redirects to it."
  type        = string
  default     = "raunaqworkwear.com"
}

variable "manage_dns" {
  description = <<-EOT
    true: create a Route 53 hosted zone for the domain (USD 0.50/month), validate the
    certificate and point the domain at CloudFront. After the first apply, set the
    `name_servers` output as the domain's name servers at the registrar.
    false: no custom domain; the site is served on the *.cloudfront.net address only.
  EOT
  type        = bool
  default     = true
}

variable "price_class" {
  description = "PriceClass_200 includes edge locations in India; PriceClass_100 does not."
  type        = string
  default     = "PriceClass_200"
}

variable "github_repository" {
  description = "owner/repo allowed to deploy through GitHub Actions OIDC. Empty disables the deploy role."
  type        = string
  default     = "RobinNagpal/raunaqworkwear"
}

variable "github_immutable_subject_prefix" {
  description = "The repository's immutable OIDC subject prefix (repo:owner@id/repo@id), from `gh api repos/OWNER/REPO/actions/oidc/customization/sub`. Empty to accept only the owner/repo form."
  type        = string
  default     = "repo:RobinNagpal@745748/raunaqworkwear@1488264224"
}

variable "create_github_oidc_provider" {
  description = "Set to false if the AWS account already has the token.actions.githubusercontent.com OIDC provider."
  type        = bool
  default     = true
}

variable "site_verification_txt" {
  description = "TXT values on the apex domain that prove ownership to search engines, e.g. google-site-verification=..."
  type        = list(string)
  default     = ["google-site-verification=CNt0KVupTybeA474Du-IhTBmsui6IZeBRCH2b3L-v0I"]
}
