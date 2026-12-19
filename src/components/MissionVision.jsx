export default function MissionVision() {
  return (
    <section id="mission" className="border-y border-forest/10 bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 max-w-xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-earth">
            Purpose & Direction
          </p>
          <h2 className="font-serif text-4xl font-normal leading-tight text-forest sm:text-5xl">
            Mission & Vision
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          <div className="border-t border-forest/20 pt-8">
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-earth">
              01 / Our Mission
            </span>
            <h3 className="mt-4 font-serif text-3xl font-normal text-forest">
              Thoughtful essentials for calmer daily upkeep.
            </h3>
            <p className="mt-4 text-base font-light leading-relaxed text-forest/80">
              To offer a focused, eco-conscious range of everyday home-care products designed for intended household use—presented with honesty, restraint, and calm visual clarity.
            </p>
          </div>

          <div className="border-t border-forest/20 pt-8">
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-earth">
              02 / Our Vision
            </span>
            <h3 className="mt-4 font-serif text-3xl font-normal text-forest">
              A more considered standard for modern homes.
            </h3>
            <p className="mt-4 text-base font-light leading-relaxed text-forest/80">
              To build a trusted home-care brand where everyday cleaning essentials feel intentional, transparent, and quietly harmonious with the spaces people share.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
