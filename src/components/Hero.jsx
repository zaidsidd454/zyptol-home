import { useEffect, useState } from 'react';
import {
  brand,
  buildProductPrebookMessage,
  buildWhatsAppUrl,
  products,
} from '../data/brand';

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
  const waUrl = buildWhatsAppUrl(buildProductPrebookMessage(activeProduct.name));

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
      <section
        id="top"
        className="relative overflow-hidden bg-cream pb-24 pt-28 md:pb-32 md:pt-36"
      >
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          {/* Minimal Left Column */}
          <div className="animate-fade-up flex flex-col items-start gap-7 text-left lg:col-span-6 lg:pr-6">
            {/* 1. Small Badge */}
            <p className="inline-flex items-center gap-2.5 rounded-full border border-forest/15 bg-cream-light px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-forest/80">
              Launching {brand.launchDateLabel}
            </p>

            {/* 2. Existing Serif Headline */}
            <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-forest sm:text-6xl lg:text-[4.5rem]">
              A gentler way to care for the <em className="italic text-earth-dark">home you love.</em>
            </h1>

            {/* 3. Short Paragraph */}
            <p className="max-w-md text-base font-light leading-relaxed text-forest/80">
              Five natural home-cleaning essentials, made to fit simply into your daily routine.
            </p>

            {/* 4. Two Buttons */}
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#B8653B] px-8 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#A1552F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8653B] focus-visible:ring-offset-2 sm:w-auto"
                >
                  Pre-book on WhatsApp
                </a>
              )}
              <a
                href="#products"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-forest/35 bg-transparent px-7 py-3 text-xs font-medium uppercase tracking-[0.16em] text-forest transition-colors hover:border-forest hover:bg-forest/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 sm:w-auto"
              >
                Explore the collection
              </a>
            </div>

            {/* 5. Slim Inline Countdown (no boxes, thin dividers) */}
            <div className="w-full max-w-md border-t border-forest/15 pt-7">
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
                      <span className="font-serif text-2xl font-normal tabular-nums leading-none text-forest sm:text-3xl">
                        {slot.value}
                      </span>
                      <span className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-forest/60 sm:text-[10px]">
                        {slot.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Auto-Rotating 5-Product Cross-Fade Showcase */}
          <div
            className="animate-fade-up-delay relative lg:col-span-6"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div
              className="relative overflow-hidden rounded-2xl border border-forest/10 p-3.5 shadow-[0_30px_70px_-24px_rgba(23,61,43,0.22)] sm:p-5"
              style={{
                background:
                  'radial-gradient(circle at 22% 18%, rgba(168,185,154,0.34), transparent 52%), radial-gradient(circle at 82% 84%, rgba(154,121,88,0.16), transparent 50%), linear-gradient(145deg, #FBF9F4 0%, #F2EDE2 58%, #E9EEE5 100%)',
              }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-cream-light shadow-[0_18px_42px_-16px_rgba(23,61,43,0.24)]">
                {products.map((product, idx) => {
                  const isActive = idx === activeIndex;
                  const src =
                    product.id === 'natural-glass-cleaner'
                      ? './images/products/glass-hero.webp'
                      : product.image;
                  return (
                    <img
                      key={product.id}
                      src={src}
                      alt={product.imageAlt}
                      width={1024}
                      height={1024}
                      loading="eager"
                      decoding="async"
                      aria-hidden={!isActive}
                      className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[600ms] ease-in-out ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  );
                })}
              </div>

              {/* 5 Dots */}
              <div
                className="mt-4 flex items-center justify-center gap-2"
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
                      className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earth ${
                        isActive ? 'w-7 bg-forest' : 'w-2.5 bg-forest/25 hover:bg-forest/50'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] uppercase tracking-[0.2em] text-forest/75">
                {activeProduct.name.toUpperCase()} — ZYPTOL HOME
              </p>
              <p className="text-[10px] uppercase tracking-[0.14em] text-forest/50">
                Illustrative mockup
              </p>
            </div>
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
            className="flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#B8653B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white"
          >
            Pre-book on WhatsApp
          </a>
        </div>
      )}
    </>
  );
}
