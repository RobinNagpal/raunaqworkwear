import type { Metadata } from "next";
import { pageKeywordTags } from "@/lib/seo";
import { EnquiryButtons } from "@/components/EnquiryButtons";
import { IndiaMap } from "@/components/IndiaMap";
import { indanePlants } from "@/lib/lpgPlants";
import { PageHeader, Section } from "@/components/Section";
import { regionCount, suppliedCount, suppliedStates, suppliedTerritories } from "@/lib/regions";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  keywords: pageKeywordTags["/locations/"],
  title: "Uniform Manufacturer in Punjab, Supplying All India",
  description: `${site.brand} workwear has been supplied to ${suppliedCount} of India's ${regionCount} states and union territories, including major refineries, LPG bottling plants and shipyards.`,
};

const referenceLine = "Ask us for references from buyers in your state.";

// Indane plants grouped by state, states in alphabetical order.
const plantsByState = Object.entries(
  indanePlants.reduce<Record<string, string[]>>((acc, p) => {
    (acc[p.state] ??= []).push(p.name);
    return acc;
  }, {}),
).sort(([a], [b]) => a.localeCompare(b));

function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700">
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function LocationsPage() {
  return (
    <>
      <PageHeader
        title="Locations We Serve"
        intro={`We have supplied workwear to buyers in ${suppliedCount} of India's ${regionCount} states and union territories, from our factory in Raman, Punjab. As a uniform manufacturer in Punjab, we deliver to Ludhiana, Chandigarh, Bathinda, Delhi NCR, Haryana, Jaipur and the rest of Rajasthan, and all over India.`}
      />

      <Section eyebrow="Across India" title={`${suppliedCount} of ${regionCount} states and union territories`} intro={referenceLine}>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <IndiaMap />
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-bold text-navy-900">States ({suppliedStates.length})</h3>
              <Tags items={suppliedStates} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-navy-900">Union territories ({suppliedTerritories.length})</h3>
              <Tags items={suppliedTerritories} />
            </div>
          </div>
        </div>
      </Section>

      <Section eyebrow="Industry sites" title="Refineries, LPG plants and shipyards" className="bg-slate-50">
        <div className="grid gap-8 lg:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-navy-900">Major refinery and petrochemical plant locations</h3>
            <Tags items={site.refinerySites} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-navy-900">Almost all LPG bottling plants of</h3>
            <Tags items={site.lpgBottlers} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-navy-900">Major shipyards</h3>
            <Tags items={site.shipyards} />
          </div>
        </div>
      </Section>

      <Section
        eyebrow="LPG bottling plants"
        title={`Indian Oil (Indane) LPG bottling plants: ${indanePlants.length} locations`}
        intro="We serve almost all LPG bottling plants of Indane (IOCL), HP Gas (HPCL) and Bharatgas (BPCL). These are the Indian Oil plants, shown as green dots on the map above."
      >
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {plantsByState.map(([state, plants]) => (
            <div key={state}>
              <h3 className="font-bold text-navy-900">
                {state} <span className="font-normal text-slate-500">({plants.length})</span>
              </h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{plants.join(", ")}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs text-slate-500">
          Plant list: Ministry of Petroleum and Natural Gas, IOCL contacts (mopng.gov.in), 2026. Map positions are approximate.
        </p>
      </Section>

      <Section title="References near you" className="bg-slate-50">
        <p className="max-w-2xl text-lg leading-8 text-slate-600">
          {referenceLine} We deliver anywhere in India, from a single sample piece to bulk orders.
        </p>
        <div className="mt-6">
          <EnquiryButtons
            subject="Buyer references"
            message={`Hello ${site.name}, could you share references from buyers in my state? My state is: `}
          />
        </div>
      </Section>
    </>
  );
}
