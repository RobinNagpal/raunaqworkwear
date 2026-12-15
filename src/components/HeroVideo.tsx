// Silent factory footage behind the home page hero, darkened so the headline stays readable.
// public/videos/hero-loop.mp4 is a 13-second montage cut from the two factory tour videos:
// the stitching floors, the cutting table and stacks of finished uniforms.
//
// The <video> is written as raw HTML on purpose: React does not put the `muted` attribute
// into server-rendered markup, and browsers only autoplay video that is muted from the
// start. Visitors who ask for reduced motion get the still poster instead.
const video = `<video class="h-full w-full object-cover motion-reduce:hidden" autoplay muted loop playsinline preload="auto" poster="/videos/hero-poster.webp" aria-hidden="true" tabindex="-1"><source src="/videos/hero-loop.mp4" type="video/mp4"></video>`;

export function HeroVideo() {
  return (
    <div aria-hidden className="absolute inset-0">
      <div
        className="h-full w-full bg-cover bg-center"
        style={{ backgroundImage: "url(/videos/hero-poster.webp)" }}
        dangerouslySetInnerHTML={{ __html: video }}
      />
      {/* Darkest behind the text on the left, lighter on the right so the footage shows. */}
      <div className="absolute inset-0 bg-linear-to-r from-navy-900/95 via-navy-900/85 to-navy-900/55" />
      <div className="absolute inset-0 bg-linear-to-t from-navy-900/80 via-transparent to-navy-900/40" />
    </div>
  );
}
