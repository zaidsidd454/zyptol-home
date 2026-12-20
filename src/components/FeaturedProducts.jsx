import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  buildProductPrebookMessage,
  buildWhatsAppUrl,
  products,
} from '../data/brand';
import ProductDetailModal from './ProductDetailModal';

// Homepage product showcase: a swipeable carousel (swipe left on phones, arrows on larger
// screens). Each card carries everything needed to act: size choice, launch price note and a
// one-tap WhatsApp pre-booking button. Full catalogue lives on /products.
export default function FeaturedProducts() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSizes, setSelectedSizes] = useState(() =>
    Object.fromEntries(products.map((p) => [p.id, p.sizes?.[0] || '']))
  );

  // Work out which card is currently centred/leading, for the dots and arrows.
  const updateActive = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children);
    if (!cards.length) return;
    const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    setAtEnd(end);
    // On phones one card is shown at a time, so the last dot lights up at the end of the track.
    // On wider screens several cards show at once, so we follow the leading card instead.
    if (end && window.matchMedia('(max-width: 1023px)').matches) {
      setActive(cards.length - 1);
      return;
    }
    let closest = 0;
    let best = Infinity;
    cards.forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - track.offsetLeft - track.scrollLeft);
      if (dist < best) {
        best = dist;
        closest = i;
      }
    });
    setActive(closest);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    updateActive();
    track.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      track.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [updateActive]);

  const goTo = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(products.length - 1, index));
    const card = track.children[clamped];
    if (!card) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' });
  };

  return (
    <section id="featured" className="overflow-hidden bg-cream py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-earth">
              The Zyptol Collection
            </p>
            <h2 className="font-serif text-4xl font-normal leading-[1.06] tracking-[-0.015em] text-forest sm:text-5xl lg:text-6xl">
              Meet Your Everyday Cleaning Essentials.
            </h2>
            <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-forest/75 sm:text-lg">
              Five thoughtful solutions. One beautifully clean home.
            </p>
          </div>

          {/* Arrows (tablet and desktop) */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              disabled={active === 0}
              aria-label="Previous product"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-forest/25 bg-cream-light text-forest transition-all hover:border-forest hover:bg-forest hover:text-cream disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-forest/25 disabled:hover:bg-cream-light disabled:hover:text-forest"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              disabled={atEnd}
              aria-label="Next product"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-forest/25 bg-cream-light text-forest transition-all hover:border-forest hover:bg-forest hover:text-cream disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-forest/25 disabled:hover:bg-cream-light disabled:hover:text-forest"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Swipe track: full-bleed on phones so the next card peeks in */}
      <div
        ref={trackRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="Zyptol products"
        className="mx-auto mt-10 flex max-w-7xl snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-6 pt-2 [scrollbar-width:none] sm:mt-12 sm:scroll-px-6 sm:gap-6 sm:px-6 lg:scroll-px-10 lg:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product, index) => {
          const activeSize = selectedSizes[product.id] || product.sizes?.[0] || '';
          const waUrl = buildWhatsAppUrl(
            buildProductPrebookMessage(product.name, activeSize)
          );
          const priceLabel =
            product.price === null || product.price === undefined
              ? 'Price at Launch'
              : product.price;

          return (
            <article
              key={product.id}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${products.length}`}
              className="group flex w-[82%] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] bg-cream-light shadow-[0_18px_48px_-24px_rgba(15,42,29,0.22)] sm:w-[46%] lg:w-[31.5%] xl:w-[23.5%]"
            >
              {/* Image stage */}
              <div
                className="relative p-4 sm:p-5"
                style={{ backgroundColor: product.accentLight || '#EFECE4' }}
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span
                    className="rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white"
                    style={{ backgroundColor: product.accentColor }}
                  >
                    {product.tag || product.category}
                  </span>
                  <span className="font-serif text-sm tracking-wide text-forest">
                    {product.code} / 0{products.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  aria-label={`View details for ${product.name}`}
                  className="block w-full overflow-hidden rounded-2xl bg-cream-light/85 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
                >
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    width={800}
                    height={800}
                    className="aspect-square w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    loading={index < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable="false"
                  />
                </button>
              </div>

              {/* Details */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-earth">
                  {product.category}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-medium leading-snug text-forest">
                  {product.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-forest/80">{product.hook}</p>

                {/* Size chips */}
                {product.sizes?.length > 0 && (
                  <div
                    className="mt-4 flex flex-wrap gap-2"
                    role="group"
                    aria-label={`Select size for ${product.name}`}
                  >
                    {product.sizes.map((size) => {
                      const isSelected = size === activeSize;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() =>
                            setSelectedSizes((prev) => ({ ...prev, [product.id]: size }))
                          }
                          aria-pressed={isSelected}
                          style={
                            isSelected
                              ? {
                                  backgroundColor: product.accentColor,
                                  borderColor: product.accentColor,
                                  color: product.textColor,
                                }
                              : undefined
                          }
                          className={`min-h-[44px] min-w-[64px] rounded-full border px-4 py-2 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-1 ${
                            isSelected
                              ? 'shadow-sm'
                              : 'border-forest/20 bg-cream text-forest hover:border-forest/50'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-forest/10 pt-4">
                  <span className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.12em] text-forest">
                    {priceLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="inline-flex min-h-[44px] items-center whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.12em] text-earth underline decoration-earth/40 underline-offset-4 transition-colors hover:text-forest"
                  >
                    View Details
                  </button>
                </div>

                {/* One-tap action */}
                {waUrl ? (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-[52px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-cream shadow-[0_14px_30px_-14px_rgba(23,61,43,0.6)] transition-all hover:bg-forest-light active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="h-4 w-4 text-sage-light" aria-hidden="true" />
                    Pre-book on WhatsApp
                  </a>
                ) : (
                  <Link
                    to="/contact#prebook"
                    className="mt-2 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-cream"
                  >
                    Pre-book Interest
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Progress dots + swipe hint */}
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose product">
            {products.map((product, i) => {
              const isActive = i === active;
              return (
                <button
                  key={product.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${product.name}`}
                  onClick={() => goTo(i)}
                  style={isActive ? { backgroundColor: product.accentColor } : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earth ${
                    isActive ? 'w-7' : 'w-2.5 bg-forest/25 hover:bg-forest/50'
                  }`}
                />
              );
            })}
          </div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-forest/55 md:hidden">
            Swipe to explore
            <ArrowRight className="ml-1.5 inline h-3 w-3" aria-hidden="true" />
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <Link to="/products" className="btn-primary w-full sm:w-auto">
            View All Products
            <ArrowRight className="h-4 w-4 text-sage-light" aria-hidden="true" />
          </Link>
        </div>

        <p className="mt-8 text-center text-[11px] uppercase tracking-[0.16em] text-forest">
          Illustrative mockups — final product packaging may vary.
        </p>
      </div>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />
    </section>
  );
}
