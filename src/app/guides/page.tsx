import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Section } from "@/components/Section";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Workwear Buying Guides",
  description:
    "Practical guides for buying Boiler Suits, Coveralls, Dangri Suits and Industrial Uniforms: fabric, GSM, reflective tape, sizes and bulk orders.",
};

export default function GuidesPage() {
  return (
    <>
      <PageHeader
        title="Buying Guides"
        intro="Practical advice for buying workwear for your team, from the people who make it."
      />
      <Section title="Guides">
        <ul className="grid gap-6 md:grid-cols-2">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}/`}
                className="block h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-safety-500 hover:shadow-md"
              >
                <h2 className="text-xl font-extrabold text-navy-900">{g.title}</h2>
                <p className="mt-2 text-slate-600">{g.summary}</p>
                <span className="mt-4 inline-block text-sm font-bold text-safety-600">Read the guide →</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
