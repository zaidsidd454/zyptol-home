import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import aboutSanctuaryImg from '../assets/about-sanctuary.jpg';

// Short homepage introduction. Full story, mission, vision and values live on /about.
export default function BrandIntro() {
  return (
    <section id="intro" className="bg-cream-light py-16 sm:py-20 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-6 lg:order-2">
          <div className="overflow-hidden rounded-[2rem] bg-cream-dark shadow-[0_24px_60px_-28px_rgba(15,42,29,0.28)]">
            <img
              src={aboutSanctuaryImg}
              alt="Sunlit minimalist kitchen counter in warm cream limestone with folded linen and glass vessel"
              className="aspect-[4/3] w-full object-cover sm:aspect-[4/5] object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:order-1 lg:pr-6">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.26em] text-earth">
            About Zyptol Home
          </p>

          <h2 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-forest sm:text-5xl lg:text-[3.5rem]">
            More Than Clean. A Better Way to Care for Your Home.
          </h2>

          <div className="editorial-rule my-8 w-20" aria-hidden="true" />

          <p className="text-base font-light leading-relaxed text-forest/80 sm:text-lg">
            The objects you reach for every morning should never feel like visual noise. Zyptol Home replaces harsh, cluttered utility aisles with calm, considered home care that feels at home in your space.
          </p>

          <Link to="/about" className="btn-primary mt-10">
            Read Our Story
            <ArrowRight className="h-4 w-4 text-sage-light" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
