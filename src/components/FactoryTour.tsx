import { factoryVideos, factoryVideosJsonLd } from "@/lib/videos";

// The factory tour videos in a grid. preload="none" means nothing is downloaded
// until a visitor presses play, so the page stays fast on mobile data.
export function FactoryTour({ withJsonLd = false }: { withJsonLd?: boolean }) {
  return (
    <div className={factoryVideos.length > 1 ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3" : "mx-auto max-w-3xl"}>
      {withJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(factoryVideosJsonLd) }} />
      )}
      {factoryVideos.map((v) => (
        <figure key={v.slug} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <video
            className="aspect-[832/464] w-full bg-navy-900"
            controls
            playsInline
            preload="none"
            poster={v.poster}
            aria-label={v.title}
          >
            <source src={v.src} type="video/mp4" />
            Your browser cannot play this video. <a href={v.src}>Download it</a> instead.
          </video>
          <figcaption className="p-5">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-lg font-extrabold text-navy-900">{v.title}</h3>
              <span className="text-sm font-semibold text-slate-500">{v.length}</span>
            </div>
            <p className="mt-1 text-sm leading-6 text-slate-600">{v.description}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
