import philosophyBgImg from '../assets/about-sanctuary.jpg';

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      className="relative overflow-hidden border-y border-forest/10 bg-cream py-28 text-forest md:py-40"
    >
      <img
        src={philosophyBgImg}
        alt="Sunlit modern home interior with warm limestone walls, folded unbleached linen, and soft natural shadows"
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="lazy"
        decoding="async"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(22,34,26,0.36) 0%, rgba(22,34,26,0.46) 50%, rgba(22,34,26,0.38) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-6 lg:px-10">
        <div className="rounded-sm border border-forest/10 bg-cream/90 px-7 py-12 text-center shadow-[0_24px_60px_-20px_rgba(15,42,29,0.35)] backdrop-blur-sm sm:px-14 sm:py-16">
          <p className="mb-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-earth-dark">
            <span className="h-px w-8 bg-earth/70" aria-hidden="true" />
            Brand Philosophy
            <span className="h-px w-8 bg-earth/70" aria-hidden="true" />
          </p>

          <blockquote className="font-serif text-3xl font-medium leading-[1.24] text-forest-dark sm:text-5xl lg:text-[3.25rem]">
            “A well-cared-for home should feel grounded, quiet, and deeply restorative—never rushed or overwhelmed.”
          </blockquote>

          <div className="mx-auto my-9 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-12 bg-sage-dark/60" />
            <span className="h-1.5 w-1.5 rounded-full bg-earth-dark" />
            <span className="h-px w-12 bg-sage-dark/60" />
          </div>

          <p className="mx-auto max-w-xl text-sm font-normal leading-relaxed text-forest-dark/85 sm:text-base">
            Inspired by the calm textures of nature—sage foliage, warm limestone, and unbleached linen—Zyptol Home approaches home care with restraint and respect for the spaces we inhabit.
          </p>
        </div>
      </div>
    </section>
  );
}
