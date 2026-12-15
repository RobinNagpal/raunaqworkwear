import type { SizeChart as Chart } from "@/lib/sizeCharts";

// One size chart: one table per garment part (a pant-shirt chart has shirt and pants).
export function SizeChart({
  chart,
  headingLevel = "h3",
  showTitle = true,
}: {
  chart: Chart;
  headingLevel?: "h2" | "h3";
  showTitle?: boolean;
}) {
  const Heading = headingLevel;
  return (
    <div>
      {showTitle && (
        <>
          <Heading className="text-lg font-bold text-navy-900">{chart.title}</Heading>
          <p className="text-sm text-slate-500">{chart.appliesTo}. All measurements in inches.</p>
        </>
      )}
      <div className={`grid gap-4 ${showTitle ? "mt-3" : ""} ${chart.tables.length > 1 ? "lg:grid-cols-2" : "max-w-2xl"}`}>
        {chart.tables.map((t) => (
          <div key={t.id} className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[22rem] text-center text-sm">
              <caption className="bg-navy-900 px-4 py-2 text-left text-sm font-bold text-white">
                {t.title} <span className="font-normal text-navy-200">(inches)</span>
              </caption>
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th scope="col" className="px-3 py-2 text-left">Size</th>
                  {t.measures.map((m) => (
                    <th key={m} scope="col" className="px-3 py-2">{m}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {t.rows.map((r) => (
                  <tr key={r.size} className="even:bg-slate-50/60">
                    <th scope="row" className="px-3 py-2 text-left font-extrabold text-safety-600">{r.size}</th>
                    {r.values.map((v, i) => (
                      <td key={i} className="px-3 py-2 text-navy-900">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {t.note && <p className="border-t border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-600">{t.note}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
