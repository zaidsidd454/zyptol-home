import { useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  brand,
  buildProductPrebookMessage,
  buildWhatsAppUrl,
  products,
} from '../data/brand';
import floorImg from '../assets/concern-floor-stains-clean.webp';
import bathroomImg from '../assets/concern-bathroom-stains-clean.webp';
import kitchenImg from '../assets/concern-kitchen-grease-clean.webp';
import glassImg from '../assets/concern-hard-water-clean.webp';
import handsImg from '../assets/concern-bad-odour-clean.webp';

const concerns = [
  {
    id: 'floors',
    label: 'Floor Stains',
    chip: 'Floor Stains',
    headline: 'Bring back the shine.',
    description: 'Everyday floor upkeep for cleaner, fresher living spaces.',
    productId: 'natural-floor-cleaner',
    image: floorImg,
    alt: 'Clean, sunlit modern pale stone tiled floor',
    featured: true,
  },
  {
    id: 'grease',
    label: 'Grease',
    chip: 'Grease',
    headline: 'Built for daily kitchen mess.',
    description: 'For everyday dishes, cookware, and utensils.',
    productId: 'natural-dishwash-liquid',
    image: kitchenImg,
    alt: 'Spotless modern light-stone kitchen countertop in daylight',
    featured: false,
  },
  {
    id: 'hands',
    label: 'Hands',
    chip: 'Hands',
    headline: 'Gentle care at every sink.',
    description: 'For regular daily hand cleansing and hygiene.',
    productId: 'natural-hand-wash',
    image: handsImg,
    alt: 'Sunlit modern living space representing calm daily hygiene',
    featured: false,
  },
  {
    id: 'toilet-stains',
    label: 'Toilet Stains',
    chip: 'Toilet Stains',
    headline: 'Confident bathroom care.',
    description: 'For routine toilet bowl cleaning and freshness.',
    productId: 'natural-toilet-cleaner',
    image: bathroomImg,
    alt: 'Bright, clean neutral-tiled modern bathroom sink',
    featured: false,
  },
  {
    id: 'glass-streaks',
    label: 'Glass & Streaks',
    chip: 'Glass & Streaks',
    headline: 'Clear mirrors, spotless panes.',
    description: 'For windows, mirrors, and smooth glass surfaces.',
    productId: 'natural-glass-cleaner',
    image: glassImg,
    alt: 'Crystal-clear frameless glass shower screen in soft daylight',
    featured: false,
  },
];

export default function ShopByConcern() {
  const [activeId, setActiveId] = useState('floors');
  const generalUrl = buildWhatsAppUrl(brand.whatsapp.generalMessage);
  const featured = concerns[0];
  const supporting = concerns.slice(1);

  const featuredProduct = products.find((p) => p.id === featured.productId);
  const featuredWaUrl = featuredProduct
    ? buildWhatsAppUrl(
        buildProductPrebookMessage(featuredProduct.name, featuredProduct.sizes?.[0])
      )
    : null;

  const handleSelectConcern = (id) => {
    setActiveId(id);
    const el = document.getElementById(`concern-card-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section
      id="concerns"
      className="border-t border-forest/10 bg-cream-light py-16 sm:py-20 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Editorial Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-earth">
              Target the Mess
            </p>
            <h2 className="font-serif text-4xl font-normal leading-[1.06] tracking-[-0.015em] text-forest sm:text-5xl lg:text-6xl">
              Whatever the Mess, We&apos;ve Got a{' '}
              <span className="italic text-[#B8653B]">Solution.</span>
            </h2>
            <p className="mt-5 max-w-lg text-base font-light leading-relaxed text-forest/75">
              Find the right cleaning essential for the everyday challenges around your home.
            </p>
          </div>

          {/* Quick-Select Filter Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Select a cleaning concern"
          >
            {concerns.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectConcern(item.id)}
                  style={
                    isActive && product?.accentColor
                      ? {
                          backgroundColor: product.accentColor,
                          borderColor: product.accentColor,
                        }
                      : undefined
                  }
                  className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 ${
                    isActive
                      ? 'text-white shadow-sm'
                      : 'border-forest/20 bg-cream text-forest hover:border-forest/50'
                  }`}
                >
                  {item.chip}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Composition */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {/* Featured Large Concern: Floor Stains */}
          {featuredProduct && (
            <article
              id={`concern-card-${featured.id}`}
              onClick={() => setActiveId(featured.id)}
              className={`group relative flex min-h-[460px] cursor-pointer flex-col justify-end overflow-hidden rounded-3xl bg-forest-dark shadow-[0_24px_60px_-24px_rgba(15,42,29,0.45)] transition-all duration-500 hover:-translate-y-1 sm:min-h-[540px] lg:col-span-7 lg:min-h-[620px] ${
                activeId === featured.id
                  ? 'ring-2 ring-earth ring-offset-2 ring-offset-cream-light'
                  : ''
              }`}
            >
              <img
                src={featured.image}
                alt={featured.alt}
                width={1024}
                height={1024}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(10, 26, 18, 0.94) 0%, rgba(10, 26, 18, 0.62) 45%, rgba(10, 26, 18, 0.14) 100%)',
                }}
                aria-hidden="true"
              />

              {/* Top Editorial Tag */}
              <div className="relative mb-auto flex items-center justify-between p-6 sm:p-9">
                <span
                  className="rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white"
                  style={{ backgroundColor: featuredProduct.accentColor }}
                >
                  Featured Concern
                </span>
                <span className="rounded-full bg-cream/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-cream backdrop-blur-sm">
                  01
                </span>
              </div>

              {/* Bottom Content */}
              <div
                className="relative p-6 text-white sm:p-9 lg:p-11"
                style={{ textShadow: '0 2px 10px rgba(0, 0, 0, 0.45)' }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D3DEC9]">
                  FLOOR STAINS
                </p>
                <h3 className="mt-2 font-serif text-4xl font-semibold leading-[1.06] text-white sm:text-5xl lg:text-[3.5rem]">
                  {featured.headline}
                </h3>
                <p className="mt-3 max-w-md text-sm font-normal leading-relaxed text-white/95 sm:text-base">
                  {featured.description}
                </p>

                <div className="mt-7 flex flex-col gap-4 border-t border-cream/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={featuredProduct.image}
                      alt={featuredProduct.imageAlt}
                      width={44}
                      height={44}
                      loading="lazy"
                      className="h-11 w-11 shrink-0 rounded-xl border border-cream/30 bg-cream object-cover"
                    />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-sage-light">
                        Matched Essential
                      </p>
                      <p className="text-sm font-medium text-cream">
                        {featuredProduct.name}
                      </p>
                    </div>
                  </div>

                  <a
                    href={featuredWaUrl || '/products'}
                    target={featuredWaUrl ? '_blank' : undefined}
                    rel={featuredWaUrl ? 'noopener noreferrer' : undefined}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest-dark transition-colors hover:bg-sage-light"
                  >
                    Explore Solution
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          )}

          {/* Supporting 2x2 Asymmetric Column */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-2 lg:gap-6">
            {supporting.map((item, idx) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              const waUrl = buildWhatsAppUrl(
                buildProductPrebookMessage(product.name, product.sizes?.[0])
              );
              const isHighlighted = activeId === item.id;

              return (
                <article
                  key={item.id}
                  id={`concern-card-${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`group relative flex min-h-[270px] cursor-pointer flex-col justify-end overflow-hidden rounded-3xl bg-forest-dark shadow-[0_18px_40px_-22px_rgba(15,42,29,0.4)] transition-all duration-500 hover:-translate-y-1 lg:min-h-[296px] ${
                    isHighlighted
                      ? 'ring-2 ring-offset-2 ring-offset-cream-light'
                      : ''
                  }`}
                  style={
                    isHighlighted
                      ? { '--tw-ring-color': product.accentColor }
                      : undefined
                  }
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(10, 26, 18, 0.94) 0%, rgba(10, 26, 18, 0.65) 50%, rgba(10, 26, 18, 0.16) 100%)',
                    }}
                    aria-hidden="true"
                  />

                  <div className="relative mb-auto flex items-center justify-between p-5">
                    <span
                      className="h-2.5 w-2.5 rounded-full ring-2 ring-cream/60"
                      style={{ backgroundColor: product.accentColor }}
                      aria-hidden="true"
                    />
                    <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-cream/75">
                      0{idx + 2}
                    </span>
                  </div>

                  <div
                    className="relative p-5 text-white"
                    style={{ textShadow: '0 2px 10px rgba(0, 0, 0, 0.45)' }}
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D3DEC9]">
                      {item.label}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold leading-tight text-white">
                      {item.headline}
                    </h3>
                    <p className="mt-1.5 text-xs font-normal leading-relaxed text-white/95">
                      {product.name}
                    </p>

                    <a
                      href={waUrl || '/products'}
                      target={waUrl ? '_blank' : undefined}
                      rel={waUrl ? 'noopener noreferrer' : undefined}
                      onClick={(e) => e.stopPropagation()}
                      className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:text-[#D3DEC9]"
                    >
                      Explore
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Footer Caption & General Enquiry */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-forest/10 pt-8 sm:flex-row">
          <p className="text-[11px] uppercase tracking-[0.16em] text-forest/50">
            Visuals are illustrative mockups.
          </p>
          {generalUrl && (
            <a
              href={generalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-forest/30 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Ask on WhatsApp
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
