import { useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildProductPrebookMessage, buildWhatsAppUrl, products } from '../data/brand';
import ProductDetailModal from './ProductDetailModal';

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section id="products" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-forest/15 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-earth">
              The Five-Product Collection
            </p>
            <h2 className="font-serif text-4xl font-normal leading-tight text-forest sm:text-5xl">
              Debut Essentials
            </h2>
          </div>
          <p className="max-w-sm text-sm font-light leading-relaxed text-forest/70">
            Five essential formulas thoughtfully designed for calm, everyday home care across every room.
          </p>
        </div>

        {/* Responsive Five-Product Grid (balanced 3 + 2 centered on desktop) */}
        <div className="mt-14 flex flex-wrap justify-center gap-x-10 gap-y-16">
          {products.map((product) => {
            const waUrl = buildWhatsAppUrl(buildProductPrebookMessage(product.name));

            return (
              <article
                key={product.id}
                className="group flex w-full flex-col rounded-sm border border-forest/10 bg-cream-light p-4 shadow-[0_14px_40px_-22px_rgba(23,61,43,0.18)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-20px_rgba(23,61,43,0.24)] sm:p-5 md:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.67rem)]"
              >
                <div className="relative overflow-hidden bg-cream-dark">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    width={900}
                    height={900}
                    className="aspect-square w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-cream/95 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-forest shadow-sm">
                    {product.code}
                  </span>
                </div>

                <div className="mt-6 flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-sage-muted px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-forest/80">
                      {product.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-normal text-forest">
                    {product.name}
                  </h3>

                  <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-forest/75">
                    {product.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between gap-4 border-t border-forest/15 pt-5">
                    {waUrl ? (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-forest transition-colors hover:text-earth"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Pre-book on WhatsApp
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    ) : (
                      <a
                        href="#prebook"
                        className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-forest transition-colors hover:text-earth"
                      >
                        Pre-book Interest
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="text-xs font-medium uppercase tracking-[0.14em] text-earth underline decoration-earth/40 underline-offset-4 transition-colors hover:text-forest"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-10 text-center text-[11px] tracking-wide text-forest/55">
          Illustrative mockup — final product packaging may vary.
        </p>
      </div>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />
    </section>
  );
}
