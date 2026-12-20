import { useEffect, useState } from 'react';
import { Calendar } from 'lucide-react';
import { brand } from '../data/brand';

function getTimeRemaining(targetISO) {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { isLive: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    isLive: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(value) {
  return String(Math.max(0, value)).padStart(2, '0');
}

export default function LaunchCountdown() {
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(brand.launchDateISO));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(brand.launchDateISO));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const slots = [
    { label: 'Days', value: pad(timeLeft.days) },
    { label: 'Hours', value: pad(timeLeft.hours) },
    { label: 'Minutes', value: pad(timeLeft.minutes) },
    { label: 'Seconds', value: pad(timeLeft.seconds) },
  ];

  return (
    <section
      id="launch"
      className="bg-forest py-16 text-cream sm:py-20 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-6 lg:px-10">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-sage-light/30 bg-cream/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-sage-light">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          Launching {brand.launchDateLabel}
        </p>

        <h2 className="font-serif text-4xl font-normal leading-[1.06] tracking-[-0.015em] text-cream sm:text-5xl lg:text-6xl">
          {timeLeft.isLive ? "We're Live!" : 'Something Better Is Coming Home.'}
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed text-cream/80 sm:text-lg">
          {timeLeft.isLive
            ? 'Zyptol Home has officially launched. Explore our five debut home-care essentials.'
            : 'A fresh approach to everyday cleaning is almost here.'}
        </p>

        {!timeLeft.isLive && (
          <div
            className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6"
            aria-live="polite"
            aria-label={`Live countdown to ${brand.launchDateLabel}`}
          >
            {slots.map((slot) => (
              <div
                key={slot.label}
                className="flex flex-col items-center justify-center rounded-3xl border border-cream/15 bg-forest-dark/60 px-4 py-8 transition-colors duration-300 hover:border-sage-light/40 sm:py-10"
              >
                <span className="font-serif text-5xl font-medium tabular-nums leading-none tracking-tight text-cream transition-all duration-300 sm:text-6xl lg:text-7xl">
                  {slot.value}
                </span>
                <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-sage-light sm:text-[11px]">
                  {slot.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
