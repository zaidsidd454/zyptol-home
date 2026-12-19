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

const cards = [
  {
    id: 'floors',
    chip: 'Floors',
    eyebrow: 'For Your Floors',
    title: 'Floor Care',
    description: 'For everyday mopping and a tidy home.',
    productId: 'natural-floor-cleaner',
    image: floorImg,
    alt: 'Clean, sunlit modern pale stone tiled floor',
  },
  {
    id: 'bathroom',
    chip: 'Bathroom',
    eyebrow: 'For Your Bathroom',
    title: 'Bathroom Care',
    description: 'For regular toilet and bathroom routines.',
    productId: 'natural-toilet-cleaner',
    image: bathroomImg,
    alt: 'Bright, clean neutral-tiled modern bathroom sink',
  },
  {
    id: 'kitchen',
    chip: 'Kitchen',
    eyebrow: 'For Your Kitchen',
    title: 'Kitchen Care',
    description: 'For everyday dishes and kitchen cleaning.',
    productId: 'natural-dishwash-liquid',
    image: kitchenImg,
    alt: 'Spotless modern light-stone kitchen countertop in daylight',
  },
  {
    id: 'windows',
    chip: 'Windows',
    eyebrow: 'For Your Windows',
    title: 'Glass & Mirror Care',
    description: 'For windows, mirrors and glass surfaces.',
    productId: 'natural-glass-cleaner',
    image: glassImg,
    alt: 'Crystal-clear frameless glass shower screen in soft daylight',
  },
  {
    id: 'hands',
    chip: 'Hands',
    eyebrow: 'For Your Hands',
    title: 'Hand Care',
    description: 'For everyday handwashing and hygiene.',
    productId: 'natural-hand-wash',
    image: handsImg,
    alt: 'Sunlit modern living space representing calm daily hygiene',
  },
];

export default function ShopByConcern() {
  const [activeId, setActiveId] = useState(null);
  const generalUrl = buildWhatsAppUrl(brand.whatsapp.generalMessage);

  const handleChipClick = (id) => {
    setActiveId(id);
    const el = document.getElementById(`concern-card-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="concerns"
      className="border-t border-forest/10 bg-cream-light py-24 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-earth">
            Shop by Concern
          </p>
          <h2 className="font-serif text-4xl font-normal leading-tight text-forest sm:text-5xl">
            What are you cleaning today?
          </h2>
          <p className="mt-4 text-base font-light leading-relaxed text-forest/75">
            Find the right Zyptol essential for every corner of your home.
          </p>
        </div>

        {/* 5 Small Filter/Jump Chips */}
        <div
          className="mt-8 flex flex-wrap gap-2.5"
          role="group"
          aria-label="Jump to cleaning area"
        >
          {cards.map((card) => {
            const isActive = activeId === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleChipClick(card.id)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earth focus-visible:ring-offset-2 ${
                  isActive
                    ? 'border-forest bg-forest text-cream'
                    : 'border-forest/20 bg-cream text-forest hover:border-forest/50'
                }`}
              >
                {card.chip}
              </button>
            );
          })}
        </div>

        {/* Bento Grid: 1 large (2x2) + 4 smaller on desktop, 2-col tablet, 1-col mobile */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {cards.map((card, idx) => {
            const product = products.find((p) => p.id === card.productId);
            if (!product) return null;
            const waUrl = buildWhatsAppUrl(buildProductPrebookMessage(product.name));
            const isHighlighted = activeId === card.id;
            const isHero = idx === 0;

            return (
              <article
                key={card.id}
                id={`concern-card-${card.id}`}
                className={`group relative flex flex-col justify-end overflow-hidden rounded-lg bg-forest shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${
                  isHero
                    ? 'min-h-[380px] sm:col-span-2 lg:col-span-2 lg:row-span-2 lg:min-h-[540px]'
                    : 'min-h-[280px] lg:min-h-[260px]'
                } ${isHighlighted ? 'ring-2 ring-earth ring-offset-2 ring-offset-cream-light' : ''}`}
              >
                <img
                  src={card.image}
                  alt={card.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
                {/* Gradient ONLY on the bottom 45% so photos stay bright */}
                <div
                  className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-[#0F2A1D]/90 via-[#173D2B]/50 to-transparent"
                  aria-hidden="true"
                />

                <div
                  className={`relative flex flex-col text-cream ${isHero ? 'p-7' : 'p-5'}`}
                  style={{ textShadow: '0 1px 8px rgba(0,0,0,0.35)' }}
                >
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-sage-light">
                    {card.eyebrow}
                  </p>
                  <h3
                    className={`mt-1 font-serif font-normal leading-snug text-cream ${
                      isHero ? 'text-4xl' : 'text-2xl'
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-light leading-relaxed text-cream/95">
                    {card.description}
                  </p>

                  {/* Product Thumbnail + Name */}
                  <div className="mt-3.5 flex items-center gap-2.5 border-t border-cream/25 pt-3">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      width={36}
                      height={36}
                      loading="lazy"
                      className="h-9 w-9 shrink-0 rounded-sm border border-cream/30 bg-cream object-cover"
                    />
                    <span className="text-xs font-medium tracking-wide text-cream">
                      {product.name}
                    </span>
                  </div>

                  {waUrl && (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-sage-light transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-light"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Pre-book on WhatsApp
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-5 text-center text-[11px] tracking-wide text-forest/55">
          Visuals are illustrative.
        </p>

        {/* Closing Line */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
          <p className="text-sm font-light text-forest/80">
            Not sure where to start? Message us on WhatsApp.
          </p>
          {generalUrl && (
            <a
              href={generalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-forest/35 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Message on WhatsApp
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
