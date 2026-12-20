import { MessageCircle } from 'lucide-react';
import { brand, buildWhatsAppUrl } from '../data/brand';

export default function FloatingWhatsApp({ hideOnMobile = false }) {
  const url = buildWhatsAppUrl(brand.whatsapp.generalMessage);
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${brand.name} on WhatsApp (${brand.whatsapp.displayNumber})`}
      title={`WhatsApp ${brand.name} — ${brand.whatsapp.displayNumber}`}
      className={`fixed bottom-20 right-4 z-40 ${hideOnMobile ? 'hidden md:inline-flex' : 'inline-flex'} h-12 w-12 items-center justify-center rounded-full border border-cream/25 bg-[#173D2B] text-cream shadow-[0_14px_34px_-10px_rgba(15,42,29,0.65)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#23523B] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earth focus-visible:ring-offset-2 md:bottom-6 md:right-6 md:h-14 md:w-14`}
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
