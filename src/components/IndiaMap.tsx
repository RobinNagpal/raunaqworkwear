import map from "@/data/indiaMap.json";
import { indanePlants } from "@/lib/lpgPlants";
import { notSupplied, siteMarkers } from "@/lib/regions";

// Marker colours: safety orange for refineries, sky blue for shipyards.
const REFINERY = "#f26b1d";
const SHIPYARD = "#38bdf8";
const LPG = "#4ade80";

// Latitude/longitude to map coordinates. The map is a Mercator projection; these constants
// were fitted to the outlines of ten states (error under 2.5 map units, about 0.1 degree).
function project(lat: number, lon: number) {
  const mercator = (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
  return { x: 20.9266 * lon - 1426.81, y: -20.96 * mercator + 837.36 };
}

// The map data predates 2019-20: Ladakh is drawn inside Jammu and Kashmir, and Dadra and
// Nagar Haveli and Daman and Diu are separate shapes. Name them as they are today.
const label: Record<string, string> = {
  "Jammu and Kashmir": "Jammu and Kashmir and Ladakh",
  "Dadra and Nagar Haveli": "Dadra and Nagar Haveli and Daman and Diu",
  "Daman and Diu": "Dadra and Nagar Haveli and Daman and Diu",
};

// India by state, with the states and union territories the company supplies shaded.
export function IndiaMap() {
  return (
    <figure>
      <svg
        viewBox={map.viewBox}
        role="img"
        aria-labelledby="india-map-title"
        className="mx-auto h-auto w-full max-w-xl"
      >
        {/* One string: mixed text and expressions in an SVG <title> break hydration. */}
        <title id="india-map-title">{`Map of India: we have supplied every state and union territory except ${notSupplied.join(" and ")}`}</title>
        {map.locations.map((l) => {
          const served = !notSupplied.includes(l.name);
          const name = label[l.name] ?? l.name;
          return (
            <path
              key={l.id}
              d={l.path}
              className={
                served
                  ? "fill-navy-800 stroke-white transition-colors hover:fill-safety-500"
                  : "fill-slate-200 stroke-slate-400"
              }
              strokeWidth={0.6}
              strokeLinejoin="round"
            >
              <title>{served ? `${name}: supplied` : `${name}: not yet supplied`}</title>
            </path>
          );
        })}
        {indanePlants.map((p) =>
          p.lat === undefined || p.lon === undefined ? null : (
            <circle key={p.name} {...(({ x, y }) => ({ cx: x, cy: y }))(project(p.lat, p.lon))} r={2.6} fill={LPG} stroke="#121e34" strokeWidth={0.6}>
              <title>{`${p.name}, ${p.state}: Indane (IOCL) LPG bottling plant`}</title>
            </circle>
          ),
        )}
        {siteMarkers.map((m) => {
          const { x, y } = project(m.lat, m.lon);
          const label = `${m.name}: ${m.kind === "refinery" ? "refinery / petrochemical plant" : "shipyard"}`;
          return m.kind === "refinery" ? (
            <circle key={m.name} cx={x} cy={y} r={5} fill={REFINERY} stroke="#fff" strokeWidth={1.5}>
              <title>{label}</title>
            </circle>
          ) : (
            <rect key={m.name} x={x - 5} y={y - 5} width={10} height={10} transform={`rotate(45 ${x} ${y})`} fill={SHIPYARD} stroke="#fff" strokeWidth={1.5}>
              <title>{label}</title>
            </rect>
          );
        })}
      </svg>
      <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-600">
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-navy-800" aria-hidden /> Supplied
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm border border-slate-400 bg-slate-200" aria-hidden /> Not yet supplied
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-full" style={{ background: REFINERY }} aria-hidden /> Refinery / petrochemical plant
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rotate-45" style={{ background: SHIPYARD }} aria-hidden /> Shipyard
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ background: LPG }} aria-hidden /> Indane (IOCL) LPG bottling plant
        </span>
        <span className="text-xs text-slate-500">
          Map not to scale. Map data:{" "}
          <a href="https://github.com/VictorCazanave/svg-maps" className="underline" target="_blank" rel="noopener noreferrer">svg-maps</a>, CC BY 4.0.
        </span>
      </figcaption>
    </figure>
  );
}
