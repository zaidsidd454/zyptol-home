import { ArrowUpRight, Building2, Hotel, MessageCircle, Store, UtensilsCrossed } from 'lucide-react';
import { brand, buildWhatsAppUrl, products } from '../data/brand';

const b2bCategories = [
  { icon: Hotel, label: 'Hotels', index: '01' },
  { icon: UtensilsCrossed, label: 'Restaurants', index: '02' },
  { icon: Building2, label: 'Offices', index: '03' },
  { icon: Store, label: 'Commercial Spaces', index: '04' },
];

export default function B2BEnquiry() {
  const b2bUrl = buildWhatsAppUrl(brand.whatsapp.b2bMessage);
  const showcaseImage = products[0]?.image || '/images/products/floor.webp';

  return (
    <section id="b2b" className="scroll-mt-[124px] bg-forest-dark py-24 text-cream md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-sage-light">
              B2B &amp; Bulk Supply
            </p>
            <h2 className="font-serif text-4xl font-normal leading-[1.06] tracking-[-0.015em] text-cream sm:text-5xl lg:text-[3.5rem]">
              Better Cleaning Solutions for Businesses.
            </h2>
            <p className="mt-5 max-w-lg text-base font-light leading-relaxed text-cream/80 sm:text-lg">
              Let&apos;s explore how Zyptol Home can support your business requirements.
            </p>

            {/* Minimal Business Categories */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {b2bCategories.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-2xl border border-cream/15 bg-forest/60 px-5 py-4 transition-colors duration-300 hover:border-sage-light/40 hover:bg-forest"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-sage-light" aria-hidden="true" />
                      <span className="text-sm font-medium tracking-wide text-cream">
                        {item.label}
                      </span>
                    </div>
                    <span className="font-serif text-sm text-cream/45">
                      {item.index}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-10">
              {b2bUrl && (
                <a
                  href={b2bUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-cream px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest-dark transition-all duration-300 hover:-translate-y-0.5 hover:bg-sage-light sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Discuss Bulk Requirements
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <p className="mt-4 text-xs font-light text-cream/55">
                Availability and details are shared directly upon enquiry.
              </p>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-cream/15 bg-forest/40 p-4 shadow-[0_28px_70px_-28px_rgba(0,0,0,0.55)] sm:p-5">
              <div className="overflow-hidden rounded-2xl bg-cream-light">
                <img
                  src={showcaseImage}
                  alt="Illustrative mockup of Zyptol Home Natural Floor Cleaner bottle"
                  width={900}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between px-1 text-[10px] uppercase tracking-[0.18em] text-cream/60">
                <span>Zyptol Home Debut Range</span>
                <span>Illustrative Mockup</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
