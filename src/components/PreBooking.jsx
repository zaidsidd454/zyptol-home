import { MessageCircle } from 'lucide-react';
import { brand, buildWhatsAppUrl } from '../data/brand';

export default function PreBooking() {
  const generalUrl = buildWhatsAppUrl(brand.whatsapp.generalMessage);
  const prebookUrl = buildWhatsAppUrl(brand.whatsapp.defaultMessage);

  return (
    <section id="prebook" className="bg-sage-muted/70 py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-forest/70">
          Early Access & Pre-Booking
        </p>

        <h2 className="font-serif text-4xl font-normal leading-tight text-forest sm:text-5xl">
          Reserve your interest ahead of launch.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-forest/80">
          Pre-booking and general enquiries run through one centrally configured official WhatsApp line. Product-specific messages are prepared automatically once the official number is added.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {prebookUrl ? (
            <a
              href={prebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-forest px-9 py-4 text-xs font-medium uppercase tracking-[0.18em] text-cream transition-colors hover:bg-forest-light"
            >
              <MessageCircle className="h-4 w-4 text-sage-light" aria-hidden="true" />
              Pre-book on WhatsApp
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex cursor-not-allowed items-center gap-3 bg-forest px-9 py-4 text-xs font-medium uppercase tracking-[0.18em] text-cream opacity-85"
              title="Set brand.whatsapp.number in src/data/brand.js to activate WhatsApp pre-booking"
            >
              <MessageCircle className="h-4 w-4 text-sage-light" aria-hidden="true" />
              Pre-book on WhatsApp (Pending Official Number)
            </button>
          )}

          {generalUrl ? (
            <a
              href={generalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-forest/35 px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-forest transition-colors hover:border-forest hover:bg-cream"
            >
              General Enquiry
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex cursor-not-allowed items-center gap-2 border border-forest/25 px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-forest/65"
            >
              General Enquiry (Pending)
            </button>
          )}
        </div>

        <p className="mt-5 text-xs tracking-wide text-forest/60">
          {brand.whatsapp.configured
            ? 'Direct WhatsApp messaging enabled via the official Zyptol Home number.'
            : brand.whatsapp.displayPlaceholder}
        </p>
      </div>
    </section>
  );
}
