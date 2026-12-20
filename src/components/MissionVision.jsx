export default function MissionVision() {
  return (
    <section
      id="mission"
      className="border-y border-forest/10 bg-cream py-16 sm:py-20 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-earth">
            Purpose &amp; Direction
          </p>
          <h2 className="font-serif text-4xl font-normal leading-tight text-forest sm:text-5xl lg:text-6xl">
            Mission &amp; Vision
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-10">
          {/* Mission Card */}
          <article className="rounded-[2rem] border border-forest/10 bg-cream-light p-8 shadow-[0_18px_44px_-28px_rgba(15,42,29,0.22)] transition-transform duration-300 hover:-translate-y-1 sm:p-10 lg:p-12">
            <span className="inline-flex rounded-full bg-forest px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-cream">
              01 / Mission
            </span>
            <h3 className="mt-6 font-serif text-3xl font-normal leading-tight text-forest sm:text-4xl">
              Thoughtful essentials for calmer daily upkeep.
            </h3>
            <p className="mt-5 text-base font-light leading-relaxed text-forest/80">
              To offer a focused, eco-conscious range of everyday home-care products designed for intended household use&mdash;presented with honesty, restraint, and calm visual clarity.
            </p>
          </article>

          {/* Vision Card */}
          <article className="rounded-[2rem] bg-forest p-8 text-cream shadow-[0_22px_50px_-24px_rgba(15,42,29,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:p-10 lg:p-12">
            <span className="inline-flex rounded-full bg-sage-light/20 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-sage-light">
              02 / Vision
            </span>
            <h3 className="mt-6 font-serif text-3xl font-normal leading-tight text-cream sm:text-4xl">
              A more considered standard for modern homes.
            </h3>
            <p className="mt-5 text-base font-light leading-relaxed text-cream/80">
              To build a trusted home-care brand where everyday cleaning essentials feel intentional, transparent, and quietly harmonious with the spaces people share.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
