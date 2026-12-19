import { useEffect, useState } from 'react';
import { ChevronDown, MessageCircle, Minus, Plus, X, ArrowUpRight } from 'lucide-react';
import { brand, buildWhatsAppUrl, products } from '../data/brand';

const faqs = [
  {
    q: 'When will this product be available?',
    a: `Zyptol Home officially launches on ${brand.launchDateLabel} at 12:00 AM IST. You can pre-book your interest directly on WhatsApp now.`,
  },
  {
    q: 'Is the packaging shown final?',
    a: 'The product visuals shown are illustrative mockups created for our pre-launch showcase. Final packaging details will be confirmed at launch.',
  },
  {
    q: 'How do I enquire about pricing or pack sizes?',
    a: `Tap the WhatsApp Pre-booking button to message our official line (${brand.whatsapp.displayNumber}) directly for upcoming launch details.`,
  },
];

export default function ProductDetailModal({ product, onClose, onSelectProduct }) {
  const [qty, setQty] = useState(1);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    setQty(1);
    setOpenFaq(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const prebookMsg = `Hello Zyptol Home! I am interested in pre-booking your ${product.name}, Quantity: ${qty}. Please share more details about the product and availability.`;
  const waUrl = buildWhatsAppUrl(prebookMsg);
  const generalUrl = buildWhatsAppUrl(brand.whatsapp.generalMessage);
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-forest-dark/70 p-4 backdrop-blur-sm sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} details`}
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-5xl rounded-sm bg-cream text-forest shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 bg-cream/95 text-forest transition-colors hover:bg-forest hover:text-cream"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Main 2-Column Product Panel */}
        <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Product Visual */}
          <div className="lg:col-span-6">
            <div className="group relative overflow-hidden rounded-sm bg-cream-dark">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="aspect-square w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span className="absolute left-3.5 top-3.5 rounded-full bg-cream/95 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-forest">
                {product.code}
              </span>
            </div>
          </div>

          {/* Right: Product Info & WhatsApp Pre-Booking */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <span className="w-fit rounded-full bg-sage-muted px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-forest/85">
              {product.category}
            </span>

            <h2 className="mt-4 font-serif text-3xl font-normal leading-tight text-forest sm:text-4xl">
              {product.name}
            </h2>

            <p className="mt-4 text-sm font-light leading-relaxed text-forest/80 sm:text-base">
              {product.description}
            </p>

            <div className="mt-6 border-y border-forest/15 py-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-forest/70">
                Pre-Booking Quantity
              </p>
              <div className="mt-3 inline-flex items-center border border-forest/20 bg-cream-light">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-10 w-10 items-center justify-center text-forest transition-colors hover:bg-cream-dark"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-serif text-xl tabular-nums text-forest">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="inline-flex h-10 w-10 items-center justify-center text-forest transition-colors hover:bg-cream-dark"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-xs font-light text-forest/60">
                Official pricing and pack sizes will be confirmed on WhatsApp ahead of our {brand.launchDateLabel} launch.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-cream transition-colors hover:bg-forest-light"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Pre-book on WhatsApp
                </a>
              )}
              {generalUrl && (
                <a
                  href={generalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-forest/30 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-forest transition-colors hover:border-forest hover:bg-cream-dark"
                >
                  Enquire
                </a>
              )}
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="border-t border-forest/15 px-6 py-8 sm:px-10">
          <h3 className="font-serif text-2xl font-normal text-forest">
            Frequently Asked Questions
          </h3>
          <div className="mt-5 divide-y divide-forest/10 border-y border-forest/10">
            {faqs.map((item, idx) => (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  aria-expanded={openFaq === idx}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-forest"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-earth transition-transform ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <p className="pb-4 text-sm font-light leading-relaxed text-forest/75">
                    {item.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        <div className="border-t border-forest/15 bg-cream-light px-6 py-8 sm:px-10">
          <h3 className="font-serif text-2xl font-normal text-forest">
            You May Also Like
          </h3>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {related.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onSelectProduct(rel)}
                className="group flex flex-col rounded-sm border border-forest/10 bg-cream p-2.5 text-left transition-colors hover:border-forest/30"
              >
                <div className="overflow-hidden bg-cream-dark">
                  <img
                    src={rel.image}
                    alt={rel.imageAlt}
                    className="aspect-square w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <p className="mt-2.5 font-serif text-base leading-snug text-forest">
                  {rel.name}
                </p>
                <span className="mt-1 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-earth">
                  View
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
