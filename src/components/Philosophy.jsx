import philosophyBotanicalImg from '../assets/philosophy-botanical.jpg';

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      className="relative overflow-hidden bg-forest py-16 text-cream sm:py-20 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Statement Column */}
        <div className="lg:col-span-7">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.26em] text-sage-light">
            Brand Philosophy
          </p>

          <blockquote className="font-serif text-3xl font-normal leading-[1.16] text-cream sm:text-5xl lg:text-[3.4rem]">
            &ldquo;A well-cared-for home should feel grounded, quiet, and deeply restorative&mdash;never rushed or overwhelmed.&rdquo;
          </blockquote>

          <div className="my-8 h-px w-16 bg-sage/60" aria-hidden="true" />

          <p className="max-w-xl text-base font-light leading-relaxed text-cream/80">
            Inspired by the calm textures of nature&mdash;sage foliage, warm limestone, and unbleached linen&mdash;Zyptol Home approaches home care with restraint and respect for the spaces we inhabit.
          </p>
        </div>

        {/* Asymmetric Botanical Image Column */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[2rem] border border-cream/15 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)]">
            <img
              src={philosophyBotanicalImg}
              alt="Botanical eucalyptus and sage leaves in soft morning mist"
              className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
