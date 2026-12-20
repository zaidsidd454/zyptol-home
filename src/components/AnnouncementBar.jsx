import { ArrowRight, Sparkles } from 'lucide-react';
import { brand, buildWhatsAppUrl } from '../data/brand';

export default function AnnouncementBar() {
  const enquiryUrl = buildWhatsAppUrl(brand.whatsapp.generalMessage);

  return (
    <div
      role="region"
      aria-label="Launch announcement"
      className="fixed inset-x-0 top-0 z-[60] h-11 w-full overflow-hidden bg-forest text-cream"
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-center gap-3 px-4 sm:gap-4 sm:px-6 lg:px-10">
        <p className="flex min-w-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-cream sm:text-xs sm:tracking-[0.16em]">
          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">
            Launching {brand.launchDateLabel}
            <span className="hidden sm:inline"> · Pre-booking open on WhatsApp</span>
          </span>
        </p>

        {enquiryUrl && (
          <a
            href={enquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-cream px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-cream-light sm:text-[11px]"
          >
            Enquire
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}