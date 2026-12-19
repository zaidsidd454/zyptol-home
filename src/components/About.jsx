import aboutSanctuaryImg from '../assets/about-sanctuary.jpg';

export default function About() {
  return (
    <section id="about" className="bg-cream-light py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Editorial Photography */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden bg-cream-dark">
            <img
              src={aboutSanctuaryImg}
              alt="Sunlit minimalist kitchen counter in warm cream limestone with folded linen and glass vessel"
              className="aspect-[4/5] w-full object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        {/* Narrative Content */}
        <div className="lg:col-span-6 lg:pl-6">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.22em] text-earth">
            About Zyptol Home
          </p>

          <h2 className="font-serif text-4xl font-normal leading-[1.12] text-forest sm:text-5xl">
            Everyday rituals, restored to simplicity.
          </h2>

          <div className="editorial-rule my-8 w-20" aria-hidden="true" />

          <div className="space-y-5 text-base font-light leading-relaxed text-forest/80">
            <p>
              We believe the objects you reach for every morning should never feel like visual noise. Zyptol Home was born from a desire to replace harsh, cluttered utility aisles with calm, considered home care that feels at home in your space.
            </p>
            <p>
              Ahead of our official launch, we are preparing a focused debut line of everyday essentials—balancing gentle, purposeful design with timeless vessels inspired by warm stone, linen, and botanical greens.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-8 border-t border-forest/15 pt-8">
            <div>
              <p className="font-serif text-3xl text-forest">01</p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-forest/65">
                Debut Collection
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-forest">2027</p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-forest/65">
                Official Launch Year
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
