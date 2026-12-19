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
    <section id="launch" className="bg-forest py-24 text-cream md:py-32">
      <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-sage-light">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          Official Launch — IST
        </p>

        <h2 className="font-serif text-4xl font-normal text-cream sm:text-5xl">
          {timeLeft.isLive ? "We're Live!" : `Launching ${brand.launchDateLabel}`}
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-sm font-light leading-relaxed text-cream/80 sm:text-base">
          {timeLeft.isLive
            ? 'Zyptol Home has officially launched. Explore our five debut home-care essentials.'
            : 'Counting down to 12:00 AM IST on 4 January 2027, when our debut five-product collection officially opens.'}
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
                className="flex flex-col items-center rounded-sm border border-cream/15 bg-forest-light/45 px-4 py-8 sm:py-10"
              >
                <span className="font-serif text-5xl font-normal tabular-nums tracking-tight text-cream sm:text-6xl">
                  {slot.value}
                </span>
                <span className="mt-2.5 text-[11px] uppercase tracking-[0.22em] text-sage-light">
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
