import { Droplets, Home, Leaf, Sparkles } from 'lucide-react';
import { pillars } from '../data/brand';

const iconMap = {
  Leaf,
  Sparkles,
  Droplets,
  Home,
};

export default function WhyChooseUs() {
  return (
    <section id="values" className="bg-cream-light py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-earth">
            Brand Values
          </p>
          <h2 className="font-serif text-4xl font-normal leading-tight text-forest sm:text-5xl">
            Designed to bring ease, warmth, and intention to daily upkeep.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => {
            const Icon = iconMap[pillar.icon] || Leaf;
            return (
              <div
                key={pillar.id}
                className="flex flex-col border-t border-forest/20 pt-7"
              >
                <div className="mb-6 flex items-center justify-between">
                  <Icon className="h-5 w-5 stroke-[1.5] text-earth" aria-hidden="true" />
                  <span className="font-serif text-sm text-forest/45">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-normal text-forest">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-forest/75">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
