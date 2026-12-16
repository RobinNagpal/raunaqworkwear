import Image from "next/image";

// Photos of our two production units, grouped by section. Files are in public/images/unit-1/
// and public/images/unit-2/, resized to 1280 px with their metadata (including location) removed.
type Group = { title: string; photos: readonly (readonly [file: string, alt: string])[] };
type Unit = { dir: string; label: string; exterior?: { file: string; caption: string }; groups: readonly Group[] };

export const units: Record<"unit1" | "unit2", Unit> = {
  unit1: {
    dir: "unit-1",
    label: "Unit 1",
    groups: [
      {
        title: "Cutting",
        photos: [
          ["cutting-table", "Orange and navy panels with reflective tape on the cutting table"],
          ["cutting-machine", "Straight-knife cutting machine on the cutting table"],
          ["cutting-and-stitching", "Cut panels ready for the stitching floor"],
          ["stitching-reflective-tape", "Stitching reflective tape onto a yellow suit"],
        ],
      },
      {
        title: "Stitching floor",
        photos: [
          ["stitching-hall-1", "Rows of sewing machines on the stitching floor"],
          ["stitching-hall-2", "Tailors stitching khaki and navy uniforms"],
          ["stitching-hall-3", "The stitching floor at work"],
          ["stitching-hall-4", "Khaki uniforms being stitched"],
        ],
      },
    ],
  },
  unit2: {
    dir: "unit-2",
    label: "Unit 2",
    exterior: { file: "exterior", caption: "The Unit 2 building from outside." },
    groups: [
      {
        title: "Coverall section",
        photos: [
          ["coverall-cutting-table", "Fabric laid out on the cutting table in the Coverall section"],
          ["coverall-section-1", "Cut Coverall panels and the long stitching hall"],
          ["coverall-section-2", "Coveralls with reflective tape being stitched"],
          ["coverall-section-3", "Rows of sewing machines in the Coverall section"],
        ],
      },
      {
        title: "Two-piece uniform section",
        photos: [
          ["two-piece-section-1", "Tailors stitching two-piece work uniforms"],
          ["two-piece-section-2", "The two-piece uniform section"],
          ["two-piece-section-3", "Stitching shirts and trousers for work uniforms"],
          ["two-piece-section-4", "Sewing machines in the two-piece uniform section"],
        ],
      },
    ],
  },
};

export function UnitGallery({ unit }: { unit: Unit }) {
  return (
    <div className="space-y-10">
      {unit.exterior && (
        <figure className="grid items-center gap-6 md:grid-cols-2">
          <Image
            src={`/images/${unit.dir}/${unit.exterior.file}.webp`}
            alt={`${unit.label}: the building from outside`}
            width={1280}
            height={960}
            sizes="(min-width:768px) 50vw, 100vw"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-sm"
          />
          <figcaption className="text-lg leading-8 text-slate-600">{unit.exterior.caption}</figcaption>
        </figure>
      )}
      {unit.groups.map((g) => (
        <div key={g.title}>
          <h3 className="text-lg font-extrabold text-navy-900">{g.title}</h3>
          <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {g.photos.map(([file, alt]) => (
              <Image
                key={file}
                src={`/images/${unit.dir}/${file}.webp`}
                alt={`${unit.label}: ${alt.charAt(0).toLowerCase()}${alt.slice(1)}`}
                width={1280}
                height={960}
                sizes="(min-width:1024px) 25vw, 50vw"
                className="aspect-[4/3] w-full rounded-xl object-cover shadow-sm"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
