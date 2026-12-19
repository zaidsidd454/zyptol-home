import { MessageCircle } from 'lucide-react';
import { brand, buildWhatsAppUrl } from '../data/brand';

export default function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(brand.whatsapp.generalMessage);
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${brand.name} on WhatsApp (${brand.whatsapp.displayNumber})`}
      title={`WhatsApp ${brand.name} — ${brand.whatsapp.displayNumber}`}
      className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full border border-cream/20 bg-forest text-cream shadow-[0_12px_32px_-8px_rgba(23,61,43,0.55)] transition-all duration-300 hover:-translate-y-1 hover:bg-forest-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earth focus-visible:ring-offset-2 md:inline-flex"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
