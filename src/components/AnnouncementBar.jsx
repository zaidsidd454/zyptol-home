import { ArrowRight, Sparkles } from 'lucide-react';
import { brand, buildWhatsAppUrl } from '../data/brand';

export default function AnnouncementBar() {
  const waUrl = buildWhatsAppUrl(brand.whatsapp.defaultMessage);

  return (
    <div className="relative z-50 bg-forest-dark text-cream">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2.5 text-center text-[11px] font-medium tracking-[0.14em] uppercase sm:px-6">
        <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-sage-light sm:block" aria-hidden="true" />
        <span className="truncate">
          Launching {brand.launchDateLabel} · Pre-booking open on WhatsApp
        </span>
        {waUrl && (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-1 rounded-full bg-cream/15 px-3 py-0.5 text-[10px] font-semibold text-cream transition-colors hover:bg-cream hover:text-forest-dark sm:inline-flex"
          >
            Enquire
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
