import type { Metadata } from "next";
import { pageKeywordTags } from "@/lib/seo";
import { EnquiryButtons } from "@/components/EnquiryButtons";
import { PageHeader, Section } from "@/components/Section";
import { SizeChart } from "@/components/SizeChart";
import { site } from "@/lib/site";
import { coverallChart, pantShirtChart } from "@/lib/sizeCharts";

export const metadata: Metadata = {
  keywords: pageKeywordTags["/size-guide/"],
  title: "Boiler Suit & Coverall Size Chart India (S to 5XL)",
  description: `${site.brand} size charts in inches for Boiler Suits, Coveralls, Dangri Suits and two-piece pant-shirt uniforms, sizes S to 5XL.`,
};

export default function SizeGuidePage() {
  return (
    <>
      <PageHeader
        title="Boiler Suit & Coverall Size Chart"
        intro="Our standard sizes, in inches. Every bulk order can also be made to your own measurements."
      />
      <Section eyebrow={coverallChart.title} title="One-piece suits" intro={`${coverallChart.appliesTo}.`}>
        <SizeChart chart={coverallChart} showTitle={false} />
      </Section>
      <Section
        eyebrow={pantShirtChart.title}
        title="Two-piece suits and pant-shirt uniforms"
        intro={`${pantShirtChart.appliesTo}.`}
        className="bg-slate-50"
      >
        <SizeChart chart={pantShirtChart} showTitle={false} />
      </Section>
      <Section title="Need a different size?">
        <p className="max-w-2xl text-lg leading-8 text-slate-600">
          Sizes go up to 5XL. Send us your team&apos;s sizes, or your own measurements, with your order.
        </p>
        <div className="mt-6">
          <EnquiryButtons subject="Size enquiry" message={`Hello ${site.name}, I have a question about sizes.`} />
        </div>
      </Section>
    </>
  );
}
