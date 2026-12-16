import Image from "next/image";

// Photos of Unit 2: the building, then the coverall and two-piece uniform floors.
const groups = [
  {
    title: "Coverall section",
    photos: [
      ["coverall-cutting-table", "Fabric laid out on the cutting table in the coverall section"],
      ["coverall-section-1", "Cut coverall panels and the long stitching hall"],
      ["coverall-section-2", "Coveralls with reflective tape being stitched"],
      ["coverall-section-3", "Rows of sewing machines in the coverall section"],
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
] as const;

export function Unit2Gallery() {
  return (
    <div className="space-y-10">
      <figure className="grid items-center gap-6 md:grid-cols-2">
        <Image
          src="/images/unit-2/exterior.webp"
          alt="Unit 2: the building from outside"
          width={1280}
          height={960}
          sizes="(min-width:768px) 50vw, 100vw"
          className="aspect-[4/3] w-full rounded-2xl object-cover shadow-sm"
        />
        <figcaption className="text-lg leading-8 text-slate-600">
          The Unit 2 building from outside.
        </figcaption>
      </figure>
      {groups.map((g) => (
        <div key={g.title}>
          <h3 className="text-lg font-extrabold text-navy-900">{g.title}</h3>
          <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {g.photos.map(([file, alt]) => (
              <Image
                key={file}
                src={`/images/unit-2/${file}.webp`}
                alt={`Unit 2: ${alt}`}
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
