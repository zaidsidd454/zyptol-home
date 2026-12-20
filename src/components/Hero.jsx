import { useEffect, useState } from 'react';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import {
  brand,
  buildProductPrebookMessage,
  buildWhatsAppUrl,
  products,
} from '../data/brand';
import { Link } from 'react-router-dom';

function getTimeRemaining(targetISO) {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { isLive: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    isLive: false,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n) {
  return String(Math.max(0, n)).padStart(2, '0');
}

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(brand.launchDateISO));
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeRemaining(brand.launchDateISO)), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (paused || prefersReduced) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % products.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [paused, activeIndex]);

  const activeProduct = products[activeIndex] || products[0];
  const waUrl = buildWhatsAppUrl(
    buildProductPrebookMessage(activeProduct.name, activeProduct.sizes?.[0])
  );

  const handleTouchStart = (e) => setTouchStartX(e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) {
      setActiveIndex((prev) =>
        dx < 0 ? (prev + 1) % products.length : (prev - 1 + products.length) % products.length
      );
    }
    setTouchStartX(null);
  };

  const slots = [
    { label: 'Days', value: pad(timeLeft.days) },
    { label: 'Hours', value: pad(timeLeft.hours) },
    { label: 'Minutes', value: pad(timeLeft.minutes) },
    { label: 'Seconds', value: pad(timeLeft.seconds) },
  ];

  return (
    <>
      {/* Top padding = announcement bar (44px) + navbar (80px) + breathing space */}
      <section
        id="top"
        className="relative overflow-hidden bg-cream pb-14 pt-36 sm:pb-16 sm:pt-40 md:pb-24 md:pt-44 lg:pt-48"
        style={{
          backgroundImage:
            'radial-gradient(circle at 82% 24%, rgba(168,185,154,0.22), transparent 44%), radial-gradient(circle at 12% 88%, rgba(184,101,59,0.08), transparent 40%)',
        }}
      >
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
          {/* Left Editorial Column */}
          <div className="motion-safe:animate-fade-up flex flex-col items-start text-left lg:col-span-6 lg:pr-6">
            {/* Launch Pill */}
            <p className="mb-6 hidden items-center gap-2.5 rounded-full sm:inline-flex border border-forest/15 bg-cream-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
              <span
                className="h-2 w-2 rounded-full transition-colors duration-500"
                style={{ backgroundColor: activeProduct.accentColor || '#173D2B' }}
                aria-hidden="true"
              />
              Launching {brand.launchDateLabel}
            </p>

            {/* Bold Primary Headline */}
            <h1 className="font-serif text-5xl font-medium leading-[1.02] tracking-[-0.02em] text-forest sm:text-6xl lg:text-[4.85rem] xl:text-[5.25rem]">
              A Better Kind of{' '}
              <em className="italic text-[#B8653B]">Clean.</em>
            </h1>

            {/* Supporting Text */}
            <p className="mt-4 max-w-lg text-base font-light sm:mt-6 leading-relaxed text-forest/80 sm:text-lg">
              Thoughtfully designed cleaning essentials for every corner of your home.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex w-full flex-col gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
              <Link
                to="/products"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-forest px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream shadow-[0_14px_30px_-14px_rgba(23,61,43,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 sm:w-auto"
              >
                Explore Our Range
                <ArrowDownRight className="h-4 w-4 text-sage-light" aria-hidden="true" />
              </Link>

              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-forest/30 bg-cream-light px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-all duration-300 hover:-translate-y-0.5 hover:border-forest hover:bg-cream-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-[#B8653B]" aria-hidden="true" />
                  Pre-book on WhatsApp
                </a>
              )}
            </div>

            {/* Slim Inline Launch Countdown */}
            <div className="mt-10 hidden w-full max-w-md border-t border-forest/15 pt-6 sm:block">
              {timeLeft.isLive ? (
                <p
                  role="timer"
                  aria-label="Zyptol Home is live"
                  className="font-serif text-3xl text-forest"
                >
                  We&apos;re Live!
                </p>
              ) : (
                <div
                  role="timer"
                  aria-label="Countdown to 4 January 2027 launch"
                  className="grid grid-cols-4 divide-x divide-forest/15"
                >
                  {slots.map((slot, i) => (
                    <div
                      key={slot.label}
                      className={`flex flex-col ${i === 0 ? 'pr-3 sm:pr-5' : 'px-3 sm:px-5'}`}
                    >
                      <span className="font-serif text-2xl font-medium tabular-nums leading-none text-forest sm:text-3xl">
                        {slot.value}
                      </span>
                      <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-forest/60 sm:text-[10px]">
                        {slot.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Art-Directed Product Stage */}
          <div
            className="motion-safe:animate-fade-up-delay relative lg:col-span-6"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div
              className="group relative overflow-hidden rounded-[2rem] border border-forest/10 p-4 shadow-[0_32px_80px_-28px_rgba(15,42,29,0.28)] transition-colors duration-700 sm:p-6"
              style={{
                background: `radial-gradient(circle at 20% 15%, ${activeProduct.accentLight || '#E8EDE3'}, transparent 58%), linear-gradient(155deg, #FBF9F4 0%, #EFE9DC 100%)`,
              }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Subtle top bar inside stage */}
              <div className="mb-4 flex items-center justify-between gap-3 px-1">
                <span
                  className="rounded-full px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-500"
                  style={{ backgroundColor: activeProduct.accentColor || '#173D2B' }}
                >
                  {activeProduct.tag || activeProduct.category}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-forest/60">
                  {activeProduct.code} / 0{products.length}
                </span>
              </div>

              {/* Product Image Frame */}
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-cream-light p-4 shadow-[0_18px_42px_-18px_rgba(15,42,29,0.22)] sm:p-6">
                {products.map((product, idx) => {
                  const isActive = idx === activeIndex;
                  const src =
                    product.id === 'natural-glass-cleaner'
                      ? '/images/products/glass-hero.webp'
                      : product.image;
                  return (
                    <img
                      key={product.id}
                      src={src}
                      alt={product.imageAlt}
                      width={1024}
                      height={1024}
                      loading={isActive ? 'eager' : 'lazy'}
                      fetchPriority={isActive ? 'high' : 'low'}
                      decoding="async"
                      aria-hidden={!isActive}
                      className={`absolute inset-0 h-full w-full object-contain object-center p-4 transition-all duration-700 ease-out motion-safe:group-hover:scale-[1.03] sm:p-6 ${
                        isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Active Product Caption & Switcher Dots */}
              <div className="mt-5 flex flex-col items-start justify-between gap-4 px-1 sm:flex-row sm:items-center">
                <div>
                  <p className="font-serif text-xl font-medium text-forest">
                    {activeProduct.name}
                  </p>
                  <p className="text-xs font-light text-forest/65">
                    {activeProduct.hook}
                  </p>
                </div>

                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label="Choose hero product preview"
                >
                  {products.map((product, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={product.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show ${product.name}`}
                        onClick={() => setActiveIndex(idx)}
                        style={
                          isActive
                            ? { backgroundColor: product.accentColor || '#173D2B' }
                            : undefined
                        }
                        className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earth ${
                          isActive ? 'w-7' : 'w-2.5 bg-forest/25 hover:bg-forest/50'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="mt-3 text-right text-[10px] uppercase tracking-[0.16em] text-forest/50">
              Illustrative mockup · Price at launch
            </p>
          </div>
        </div>
      </section>

      {/* Mobile-only Sticky Bottom Pre-book Bar */}
      {waUrl && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-forest/15 bg-cream/95 px-4 py-2.5 backdrop-blur-sm md:hidden">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream"
          >
            <MessageCircle className="h-4 w-4 text-sage-light" aria-hidden="true" />
            Pre-book on WhatsApp
          </a>
        </div>
      )}
    </>
  );
}