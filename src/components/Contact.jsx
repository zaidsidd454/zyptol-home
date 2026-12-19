import { Clock, MapPin, Mail, MessageCircle } from 'lucide-react';
import { brand, buildWhatsAppUrl } from '../data/brand';

export default function Contact() {
  const enquiryUrl = buildWhatsAppUrl(brand.whatsapp.generalMessage);

  return (
    <section id="contact" className="bg-cream-light py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-earth">
              Contact
            </p>
            <h2 className="font-serif text-4xl font-normal leading-tight text-forest sm:text-5xl">
              Get in touch with {brand.name}.
            </h2>
            <p className="mt-5 text-base font-light leading-relaxed text-forest/80">
              Official contact details, customer support email, and business location will be published here ahead of our {brand.launchDateLabel} launch.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7">
            <div className="border-t border-forest/20 pt-6">
              <Mail className="h-5 w-5 stroke-[1.5] text-earth" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl text-forest">Email</h3>
              <p className="mt-2 text-sm font-light text-forest/70">
                {brand.contact.email || 'To be announced prior to launch.'}
              </p>
            </div>

            <div className="border-t border-forest/20 pt-6">
              <MapPin className="h-5 w-5 stroke-[1.5] text-earth" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl text-forest">Location</h3>
              <p className="mt-2 text-sm font-light text-forest/70">
                {brand.contact.address || 'To be announced prior to launch.'}
              </p>
            </div>

            <div className="border-t border-forest/20 pt-6">
              <Clock className="h-5 w-5 stroke-[1.5] text-earth" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl text-forest">Support Hours</h3>
              <p className="mt-2 text-sm font-light text-forest/70">
                {brand.contact.hours || 'To be announced prior to launch.'}
              </p>
            </div>

            <div className="border-t border-forest/20 pt-6">
              <MessageCircle className="h-5 w-5 stroke-[1.5] text-earth" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl text-forest">General Enquiry</h3>
              {enquiryUrl ? (
                <a
                  href={enquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-forest underline underline-offset-4 hover:text-earth"
                >
                  Message on WhatsApp
                </a>
              ) : (
                <p className="mt-2 text-sm font-light text-forest/70">
                  {brand.whatsapp.displayPlaceholder}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
