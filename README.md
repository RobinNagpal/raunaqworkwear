# raunaqworkwear.com

Website for **M/S Raunaq Traders**, a workwear manufacturer in Raman, Bathinda (Punjab): boiler suits, coveralls, safety dangri suits and industrial uniforms.

It's a [Next.js](https://nextjs.org) site exported as static files (`output: "export"`), stored in a private S3 bucket and served through CloudFront. No server runs, so hosting costs very little.

## What's in the repo

| Path | What it is |
| --- | --- |
| `src/app/` | Pages: home, `/products/`, `/products/<category>/`, `/products/<category>/<product>/`, `/about/`, `/contact/`, 404, sitemap, robots |
| `src/lib/site.ts` | Business details: name, phone, address, GST, ratings, reviews. **Edit contact details here.** |
| `src/data/catalog.json` | 62 products in 12 categories, with prices, MOQ, specs, features and photos. Generated, don't edit by hand. |
| `public/images/` | Product photos (WebP) and company photos (logo, factory, ISO certificate) |
| `scripts/import_indiamart.py` | Pulls the catalogue from the company's [IndiaMART page](https://www.indiamart.com/raunaq-traders-punjab/) again |
| `infra/` | Terraform for S3, CloudFront, ACM certificate, Route 53 and the GitHub deploy role |
| `.github/workflows/` | `ci.yml` (lint, typecheck, build, terraform validate) and `deploy.yml` (deploys on push to `main`) |

## Before launch

In `src/lib/site.ts`:

- **`phone`**: right now this is the IndiaMART call-forwarding number (`+91-8047546542`). Replace it with the company's own number.
- **`whatsapp`** and **`email`**: leave them empty to hide the WhatsApp and email buttons. Once filled in, they also become where the quote form on `/contact/` sends enquiries.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build      # writes the static site to out/
```

## Updating the products

The catalogue was imported from IndiaMART. To pick up changes there:

```bash
pip install beautifulsoup4 pillow
python3 scripts/import_indiamart.py
```

This rewrites `src/data/catalog.json`. Photos are saved to `public/images/products/` and existing files are left alone. Review the diff, then commit.

## Hosting on AWS (S3 + CloudFront)

### One-time setup

Prerequisites: [Terraform](https://developer.hashicorp.com/terraform/install) ≥ 1.6 and AWS credentials for the account (`aws configure`, or `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` set in the environment).

```bash
cd infra
terraform init
```

1. **Create the DNS zone first:**

   ```bash
   terraform apply -target=aws_route53_zone.site
   terraform output name_servers
   ```

   At the registrar where `raunaqworkwear.com` was bought, replace the domain's name servers with the four that were printed. DNS changes can take anywhere from a few minutes to a few hours to spread.

2. **Create everything else:**

   ```bash
   terraform apply
   ```

   This step waits until ACM can validate the certificate over DNS, so it only finishes once step 1 has taken effect.

3. **Connect GitHub:** the deploy workflow logs in with an IAM user's access key. In this repo, go to *Settings → Secrets and variables → Actions* and add:

   | Kind | Name | Value |
   | --- | --- | --- |
   | Secret | `AWS_ACCESS_KEY_ID` | access key of an IAM user that can write the bucket |
   | Secret | `AWS_SECRET_ACCESS_KEY` | its secret key |
   | Variable (optional) | `S3_BUCKET` | defaults to `raunaqworkwear-com-site` |
   | Variable (optional) | `AWS_REGION` | defaults to `ap-south-1` |
   | Variable | `CLOUDFRONT_DISTRIBUTION_ID` | `terraform output -raw cloudfront_distribution_id`. Until it is set, deploys only upload to S3. |

   That user needs `s3:ListBucket`, `s3:PutObject` and `s3:DeleteObject` on the bucket, and `cloudfront:CreateInvalidation` on the distribution. Terraform also creates an OIDC role (`deploy_role_arn` output) if you'd rather not store keys in GitHub.

To try it without a domain, run `terraform apply -var manage_dns=false`. The site is then served only at the `cloudfront_domain` output.

If the AWS account already has a GitHub OIDC provider, add `-var create_github_oidc_provider=false`.

### Deploying

Every push to `main` builds the site, syncs `out/` to S3 and invalidates the CloudFront cache. The workflow prints the AWS identity it is using, which helps when an upload is denied. You can also start a deploy by hand from the *Actions* tab (**Deploy → Run workflow**). To deploy manually instead:

```bash
npm run build
aws s3 sync out s3://<bucket> --delete
aws cloudfront create-invalidation --distribution-id <id> --paths "/*"
```

### How it's set up

- The S3 bucket is private and only CloudFront can read it (Origin Access Control).
- A CloudFront Function maps `/about/` to `/about/index.html`, adds the missing slash to `/about`, and redirects `www.` to the bare domain.
- Files under `_next/static/` have hashed names, so they're cached for a year. HTML and images are cached at the edge for a day and replaced on every deploy by the invalidation.
- Price class `PriceClass_200` is used because it includes edge locations in India. `PriceClass_100` doesn't.
- HTTPS uses a free ACM certificate. Security headers come from AWS's managed `SecurityHeadersPolicy`.

### Expected cost

For a small business site, roughly **USD 0.50–1 per month**:

- **Route 53 hosted zone:** USD 0.50/month. This is the only fixed cost.
- **S3:** the built site is about 12 MB, which costs well under USD 0.01/month.
- **CloudFront:** the always-free tier covers 1 TB of transfer and 10 million requests a month.
- **ACM certificate and CloudFront Function:** free at this scale.
- **Invalidations:** the first 1,000 paths each month are free, and each deploy uses one (`/*`).

The domain registration itself is billed separately by the registrar.
