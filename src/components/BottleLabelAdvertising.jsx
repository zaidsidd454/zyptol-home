import { ArrowUpRight, Megaphone, MessageCircle } from 'lucide-react';
import { brand, buildWhatsAppUrl } from '../data/brand';

export default function BottleLabelAdvertising() {
  const adUrl = buildWhatsAppUrl(brand.whatsapp.advertisingMessage);

  return (
    <section
      id="partnerships"
      className="scroll-mt-[124px] border-y border-forest/10 bg-cream py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Bottle-Focused Visual */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-forest/10 bg-gradient-to-br from-[#FBF9F4] via-[#F2EDE2] to-[#E5EBE0] p-4 shadow-[0_24px_60px_-28px_rgba(15,42,29,0.24)] sm:p-6">
              <div className="overflow-hidden rounded-2xl bg-cream-light">
                <img
                  src="/images/products/glass-hero.webp"
                  alt="Illustrative mockup of Zyptol Home bottle representing label advertising placement opportunities"
                  width={900}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between px-1 text-[10px] uppercase tracking-[0.18em] text-forest/60">
                <span>Label Placement Concept</span>
                <span>Illustrative Mockup</span>
              </div>
            </div>
          </div>

          {/* Right Editorial Content */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-earth/30 bg-cream-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-earth-dark">
              <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
              Brand Collaborations
            </p>

            <h2 className="font-serif text-4xl font-normal leading-[1.06] tracking-[-0.015em] text-forest sm:text-5xl lg:text-[3.5rem]">
              Your Brand. On Every Bottle.
            </h2>

            <p className="mt-5 max-w-lg text-base font-light leading-relaxed text-forest/80 sm:text-lg">
              Explore bottle-label advertising and brand collaboration opportunities with Zyptol Home.
            </p>

            <div className="mt-10">
              {adUrl && (
                <a
                  href={adUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-[#B8653B] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A1552F] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Explore Advertising Partnership
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <p className="mt-4 text-xs font-light text-forest/60">
                Collaboration details are shared directly upon enquiry on WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
