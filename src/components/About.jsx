import aboutSanctuaryImg from '../assets/about-sanctuary.jpg';

export default function About() {
  return (
    <section id="about" className="bg-cream-light py-16 sm:py-20 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Large Editorial Lifestyle Imagery */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[2rem] bg-cream-dark shadow-[0_24px_60px_-28px_rgba(15,42,29,0.28)]">
            <img
              src={aboutSanctuaryImg}
              alt="Sunlit minimalist kitchen counter in warm cream limestone with folded linen and glass vessel"
              className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        {/* Concise Editorial Brand Story */}
        <div className="lg:col-span-6 lg:pl-6">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.26em] text-earth">
            About Zyptol Home
          </p>

          <h2 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-forest sm:text-5xl lg:text-[3.5rem]">
            More Than Clean. A Better Way to Care for Your Home.
          </h2>

          <div className="editorial-rule my-8 w-20" aria-hidden="true" />

          <div className="space-y-5 text-base font-light leading-relaxed text-forest/80 sm:text-lg">
            <p>
              The objects you reach for every morning should never feel like visual noise. Zyptol Home replaces harsh, cluttered utility aisles with calm, considered home care that feels at home in your space.
            </p>
            <p>
              Ahead of our official launch, we are preparing a focused five-product debut—balancing purposeful everyday use with a bold, modern visual identity.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-forest/15 pt-8">
            <div>
              <p className="font-serif text-4xl font-normal text-forest">05</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest/60">
                Core Essentials
              </p>
            </div>
            <div>
              <p className="font-serif text-4xl font-normal text-forest">2027</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest/60">
                Launch Year
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
