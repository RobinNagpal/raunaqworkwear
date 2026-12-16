import Image from "next/image";

// Photos of our two production units, grouped by section. Files are in public/images/unit-1/
// and public/images/unit-2/, resized to 1280 px with their metadata (including location) removed.
type Group = { title: string; photos: readonly (readonly [file: string, alt: string])[] };
type Unit = { dir: string; label: string; groups: readonly Group[] };

export const units: Record<"unit1" | "unit2", Unit> = {
  unit1: {
    dir: "unit-1",
    label: "Unit 1",
    groups: [
      {
        title: "Cutting",
        photos: [
          ["cutting-table", "orange and navy panels with reflective tape on the cutting table"],
          ["cutting-machine", "straight-knife cutting machine on the cutting table"],
          ["cutting-and-stitching", "cut panels ready for the stitching floor"],
          ["stitching-reflective-tape", "stitching reflective tape onto a yellow suit"],
        ],
      },
      {
        title: "Stitching floor",
        photos: [
          ["stitching-hall-1", "rows of sewing machines on the stitching floor"],
          ["stitching-hall-2", "tailors stitching khaki and navy uniforms"],
          ["stitching-hall-3", "the stitching floor at work"],
          ["stitching-hall-4", "khaki uniforms being stitched"],
        ],
      },
    ],
  },
  unit2: {
    dir: "unit-2",
    label: "Unit 2",
    groups: [
      {
        title: "Coverall section",
        photos: [
          ["coverall-cutting-table", "fabric laid out on the cutting table in the Coverall section"],
          ["coverall-section-1", "cut Coverall panels and the long stitching hall"],
          ["coverall-section-2", "Coveralls with reflective tape being stitched"],
          ["coverall-section-3", "rows of sewing machines in the Coverall section"],
        ],
      },
      {
        title: "Two-piece uniform section",
        photos: [
          ["two-piece-section-1", "tailors stitching two-piece work uniforms"],
          ["two-piece-section-2", "the two-piece uniform section"],
          ["two-piece-section-3", "stitching shirts and trousers for work uniforms"],
          ["two-piece-section-4", "sewing machines in the two-piece uniform section"],
        ],
      },
    ],
  },
};

export function UnitGallery({ unit }: { unit: Unit }) {
  return (
    <div className="space-y-10">
      {unit.groups.map((g) => (
        <div key={g.title}>
          <h3 className="text-lg font-extrabold text-navy-900">{g.title}</h3>
          <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {g.photos.map(([file, alt]) => (
              <Image
                key={file}
                src={`/images/${unit.dir}/${file}.webp`}
                alt={`${unit.label}: ${alt}`}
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
