import { ArrowRight, Droplets, Home, Sparkles, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  {
    id: 'floor-care',
    label: 'Floor Care',
    detail: 'Natural Floor Cleaner',
    icon: Home,
    href: '#products',
  },
  {
    id: 'bathroom-care',
    label: 'Bathroom Care',
    detail: 'Natural Toilet Cleaner',
    icon: Droplets,
    href: '#products',
  },
  {
    id: 'kitchen-care',
    label: 'Kitchen Care',
    detail: 'Natural Dishwash Liquid',
    icon: Utensils,
    href: '#products',
  },
  {
    id: 'essentials',
    label: 'Glass & Hand Care',
    detail: 'Glass Cleaner & Hand Wash',
    icon: Sparkles,
    href: '#products',
  },
];

export default function ShopByCategory() {
  return (
    <section id="categories" className="border-y border-forest/10 bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.22em] text-earth">
              Browse the Range
            </p>
            <h2 className="font-serif text-3xl font-normal text-forest sm:text-4xl">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-forest transition-colors hover:text-earth"
          >
            View All 5 Essentials
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <a
                key={cat.id}
                href={cat.href}
                className="group flex items-start justify-between rounded-sm border border-forest/15 bg-cream-light p-6 transition-all duration-300 hover:border-forest/35 hover:shadow-sm"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sage-muted text-forest transition-colors group-hover:bg-forest group-hover:text-cream">
                    <Icon className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-normal text-forest">
                    {cat.label}
                  </h3>
                  <p className="mt-1 text-xs font-light text-forest/70">{cat.detail}</p>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 text-earth transition-transform group-hover:translate-x-1" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
