import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  buildProductPrebookMessage,
  buildWhatsAppUrl,
  products,
} from '../data/brand';
import ProductDetailModal from './ProductDetailModal';

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [selectedSizes, setSelectedSizes] = useState(() =>
    Object.fromEntries(products.map((p) => [p.id, p.sizes?.[0] || '']))
  );

  const handleSizeSelect = (productId, size) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  return (
    <section id="products" className="scroll-mt-[124px] bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Editorial Section Header */}
        <div className="max-w-3xl">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-earth">
            The Zyptol Collection
          </p>

          <h2 className="font-serif text-4xl font-normal leading-[1.06] tracking-[-0.015em] text-forest sm:text-5xl lg:text-6xl">
            Meet Your Everyday Cleaning Essentials.
          </h2>

          <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-forest/75 sm:text-lg">
            Five thoughtful solutions. One beautifully clean home.
          </p>
        </div>

        {/* Product Grid */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {products.map((product, index) => {
            const activeSize =
              selectedSizes[product.id] || product.sizes?.[0] || '';

            const waUrl = buildWhatsAppUrl(
              buildProductPrebookMessage(product.name, activeSize)
            );

            const priceLabel =
              product.price === null || product.price === undefined
                ? 'Price at Launch'
                : product.price;

            const isLeadRow = index < 2;

            return (
              <article
                key={product.id}
                className={`group flex flex-col overflow-hidden rounded-[2rem] bg-cream-light shadow-[0_18px_48px_-24px_rgba(15,42,29,0.18)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-24px_rgba(15,42,29,0.26)] ${
                  isLeadRow ? 'lg:col-span-6' : 'lg:col-span-4'
                }`}
              >
                {/* Product Image Stage */}
                <div
                  className="relative overflow-hidden p-5 sm:p-7"
                  style={{
                    backgroundColor: product.accentLight || '#EFECE4',
                  }}
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    {product.tag ? (
                      <span
                        className="rounded-full px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white"
                        style={{ backgroundColor: product.accentColor }}
                      >
                        {product.tag}
                      </span>
                    ) : (
                      <span className="rounded-full bg-cream/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-forest">
                        {product.category}
                      </span>
                    )}

                    <span className="font-serif text-sm tracking-wide text-forest">
                      {product.code}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    aria-label={`View details for ${product.name}`}
                    className="block w-full overflow-hidden rounded-2xl bg-cream-light/80 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 sm:p-6"
                  >
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      width={900}
                      height={900}
                      className="aspect-square w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                </div>

                {/* Product Details */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-forest">
                    {product.category}
                  </p>

                  <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-forest sm:text-3xl">
                    {product.name}
                  </h3>

                  <p className="mt-1.5 text-sm font-semibold text-forest">
                    {product.hook}
                  </p>

                  <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-forest/75">
                    {product.description}
                  </p>

                  {/* Size Selector */}
                  {product.sizes?.length > 0 && (
                    <div className="mt-6">
                      <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-forest">
                        Size
                      </p>

                      <div
                        className="flex flex-wrap gap-2"
                        role="group"
                        aria-label={`Select size for ${product.name}`}
                      >
                        {product.sizes.map((size) => {
                          const isSelected = size === activeSize;

                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() =>
                                handleSizeSelect(product.id, size)
                              }
                              aria-pressed={isSelected}
                              style={
                                isSelected
                                  ? {
                                      backgroundColor: product.accentColor,
                                      borderColor: product.accentColor,
                                      color: product.textColor,
                                    }
                                  : undefined
                              }
                              className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-1 ${
                                isSelected
                                  ? 'shadow-sm'
                                  : 'border-forest/20 bg-cream text-forest hover:border-forest/50'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Price & Details */}
                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-forest/10 pt-5">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                      {priceLabel}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.14em] text-earth underline decoration-earth/40 underline-offset-4 transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
                    >
                      View Details
                    </button>
                  </div>

                  {/* WhatsApp Pre-book CTA */}
                  <div className="mt-4">
                    {waUrl ? (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-forest-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
                      >
                        <MessageCircle
                          className="h-4 w-4 text-sage-light"
                          aria-hidden="true"
                        />
                        Pre-book on WhatsApp
                        <ArrowUpRight
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <Link
                        to="/#prebook"
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-cream hover:bg-forest-light"
                      >
                        Pre-book Interest
                        <ArrowUpRight
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-12 text-center text-[11px] uppercase tracking-[0.16em] text-forest">
          Illustrative mockups — final product packaging may vary.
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