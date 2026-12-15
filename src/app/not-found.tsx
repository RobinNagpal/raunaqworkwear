import Image from "next/image";
import Link from "next/link";
import { EnquiryButtons } from "@/components/EnquiryButtons";
import { categories } from "@/lib/catalog";
import { site } from "@/lib/site";

// Served for any missing page (CloudFront maps S3's 403/404 to /404.html, see infra/main.tf).
export default function NotFound() {
  const popular = categories.filter((c) => c.products.length > 0).slice(0, 4);
  return (
    <>
      <div className="bg-navy-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center lg:px-8">
          <Image src="/images/company/sg-logo.svg" alt="" width={96} height={96} unoptimized className="shrink-0 rounded-full bg-white p-2" />
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-safety-500">Error 404</p>
            <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">This page has clocked off</h1>
            <p className="mt-3 max-w-xl text-lg text-navy-100">
              The page you were looking for has moved or does not exist. Our workwear is still all here.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/" className="rounded-lg bg-safety-500 px-5 py-3 font-bold text-white transition hover:bg-safety-600">
                Go to the home page
              </Link>
              <Link href="/products/" className="rounded-lg border border-white/30 px-5 py-3 font-bold text-white transition hover:border-white">
                Browse all products
              </Link>
            </div>
          </div>
        </div>
        <div className="hazard h-2" aria-hidden />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-extrabold text-navy-900">Popular categories</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {popular.map((c) => (
            <Link
              key={c.slug}
              href={`/products/${c.slug}/`}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-safety-500 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-white">
                {c.products[0]?.images[0] && (
                  <Image
                    src={c.products[0].images[0]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-contain p-3 transition duration-500 ease-out group-hover:scale-110"
                  />
                )}
              </div>
              <p className="bg-navy-900 px-4 py-3 font-display text-lg font-bold text-white">{c.name}</p>
            </Link>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-navy-900">Looking for something specific?</h2>
          <p className="mt-1 text-slate-600">Call or WhatsApp us and tell us what you need. We&apos;ll send you our best price.</p>
          <div className="mt-5">
            <EnquiryButtons subject="Workwear enquiry" message={`Hello ${site.name}, I would like a quote for workwear.`} />
          </div>
        </div>
      </div>
    </>
  );
}
