import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryButtons } from "@/components/EnquiryButtons";
import { PageHeader } from "@/components/Section";
import { getGuide, guides } from "@/lib/guides";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  return { title: guide.title, description: guide.description, ...(guide.keywords && { keywords: guide.keywords }) };
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    url: `${site.url}/guides/${guide.slug}/`,
    author: { "@type": "Organization", name: site.legalName, url: site.url },
    publisher: { "@type": "Organization", name: site.legalName, url: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        title={guide.title}
        intro={guide.summary}
        crumbs={
          <>
            <Link href="/" className="hover:text-white">Home</Link> / <Link href="/guides/" className="hover:text-white">Buying Guides</Link>
          </>
        }
      />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        {guide.sections.map((s) => (
          <section key={s.heading} className="mb-10">
            <h2 className="text-2xl font-extrabold text-navy-900">{s.heading}</h2>
            {s.body.map((b, i) =>
              typeof b === "string" ? (
                <p key={i} className="mt-4 text-lg leading-8 text-slate-700">{b}</p>
              ) : (
                <ul key={i} className="mt-4 space-y-3">
                  {b.list.map((item) => (
                    <li key={item} className="flex gap-3 text-lg leading-8 text-slate-700">
                      <span className="mt-3 h-2 w-2 shrink-0 rounded-sm bg-safety-500" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              ),
            )}
          </section>
        ))}

        <aside className="rounded-2xl bg-navy-50 p-6">
          <h2 className="text-lg font-extrabold text-navy-900">See also</h2>
          <ul className="mt-3 space-y-2">
            {guide.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="font-semibold text-safety-600 hover:text-safety-700">{r.label} →</Link>
              </li>
            ))}
          </ul>
        </aside>

        <div className="mt-10 rounded-2xl border border-slate-200 p-6">
          <h2 className="text-xl font-extrabold text-navy-900">Need workwear for your team?</h2>
          <p className="mt-2 text-slate-600">Tell us the garment, quantity and sizes, and we will send you our best price.</p>
          <div className="mt-5">
            <EnquiryButtons subject={`Enquiry from guide: ${guide.title}`} message={`Hello ${site.name}, I read your guide "${guide.title}" and would like a quote.`} />
          </div>
        </div>
      </article>
    </>
  );
}
