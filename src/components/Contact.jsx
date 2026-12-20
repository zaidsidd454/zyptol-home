import { ArrowUpRight, Building2, Megaphone, MessageCircle } from 'lucide-react';
import { brand, buildWhatsAppUrl } from '../data/brand';
import contactLifestyleImg from '../assets/about-sanctuary.jpg';

const enquiryPaths = [
  {
    id: 'general',
    icon: MessageCircle,
    title: 'General Enquiry',
    description: 'Questions about our five debut essentials or upcoming launch.',
    cta: 'Start a Chat',
    message: brand.whatsapp.generalMessage,
  },
  {
    id: 'b2b',
    icon: Building2,
    title: 'B2B / Bulk Enquiry',
    description: 'For hotels, restaurants, offices, commercial spaces, and distributors.',
    cta: 'Discuss Bulk Supply',
    message: brand.whatsapp.b2bMessage,
  },
  {
    id: 'advertising',
    icon: Megaphone,
    title: 'Bottle Label Advertising',
    description: 'Explore brand collaboration and bottle-label placement opportunities.',
    cta: 'Explore Partnership',
    message: brand.whatsapp.advertisingMessage,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-cream-light py-16 sm:py-20 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left Column: Heading, Copy & Three Enquiry Paths */}
        <div className="lg:col-span-6">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-earth">
            Contact
          </p>
          <h2 className="font-serif text-4xl font-normal leading-[1.06] tracking-[-0.015em] text-forest sm:text-5xl lg:text-[3.5rem]">
            Let&apos;s Talk About a Better Clean.
          </h2>
          <p className="mt-5 max-w-lg text-base font-light leading-relaxed text-forest/80 sm:text-lg">
            Have a question, business enquiry or collaboration idea? We&apos;d love to hear from you.
          </p>

          <div className="mt-10 space-y-4">
            {enquiryPaths.map((item) => {
              const Icon = item.icon;
              const url = buildWhatsAppUrl(item.message);
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-forest/10 bg-cream p-5 transition-all duration-300 hover:border-forest/25 hover:shadow-md sm:flex-row sm:items-center sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-muted text-forest">
                      <Icon className="h-4 w-4 stroke-[1.7]" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl font-medium leading-tight text-forest">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-light leading-relaxed text-forest/75 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-forest/25 bg-cream-light px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
                    >
                      {item.cta}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs text-forest/55">
                      {brand.whatsapp.displayPlaceholder}
                    </span>
                  )}
                </article>
              );
            })}
          </div>

          <p className="mt-6 text-xs font-light text-forest/60">
            Official WhatsApp line: {brand.whatsapp.displayNumber}
          </p>
        </div>

        {/* Right Column: Balanced Editorial Lifestyle Photograph */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[2rem] bg-cream-dark shadow-[0_24px_60px_-28px_rgba(15,42,29,0.28)]">
            <img
              src={contactLifestyleImg}
              alt="Clean sunlit modern kitchen counter in warm cream limestone and natural light oak"
              width={1024}
              height={1280}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
