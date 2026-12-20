import { Link } from 'react-router-dom';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { brand, buildWhatsAppUrl } from '../data/brand';

export default function PreBooking() {
  const prebookUrl = buildWhatsAppUrl(brand.whatsapp.defaultMessage);
  const generalUrl = buildWhatsAppUrl(brand.whatsapp.generalMessage);

  return (
    <div id="prebook" className="scroll-mt-[124px]">
      {/* Pre-Booking Experience */}
      <section className="bg-sage-muted/60 py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-10">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-earth">
            Pre-Booking Open
          </p>

          <h2 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-forest sm:text-5xl lg:text-6xl">
            Be Among the First to Experience Zyptol.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-forest/80 sm:text-lg">
            Get in touch with us on WhatsApp to register your interest ahead of launch.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4">
            {prebookUrl ? (
              <a
                href={prebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#B8653B] px-10 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-[0_16px_34px_-14px_rgba(184,101,59,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A1552F] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Pre-book on WhatsApp
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex min-h-[54px] cursor-not-allowed items-center justify-center gap-2.5 rounded-full bg-forest px-10 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-cream opacity-80"
              >
                <MessageCircle className="h-4 w-4 text-sage-light" aria-hidden="true" />
                Pre-book on WhatsApp
              </button>
            )}

            <p className="text-xs font-medium tracking-wide text-forest/65">
              Official WhatsApp: {brand.whatsapp.displayNumber}
            </p>
          </div>
        </div>
      </section>

      {/* Final Promotional CTA */}
      <section className="border-t border-forest/10 bg-cream py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6 lg:px-10">
          <h2 className="font-serif text-4xl font-normal leading-tight text-forest sm:text-5xl">
            Ready for a Better Kind of Clean?
          </h2>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/products"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-forest px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-light sm:w-auto"
            >
              Explore Our Products
              <ArrowDownRight className="h-4 w-4 text-sage-light" aria-hidden="true" />
            </Link>

            {generalUrl && (
              <a
                href={generalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-forest/30 bg-cream-light px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-all duration-300 hover:-translate-y-0.5 hover:border-forest hover:bg-cream-dark sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#B8653B]" aria-hidden="true" />
                Chat With Us
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
