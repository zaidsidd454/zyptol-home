import { useState } from 'react';
import { ArrowUpRight, Bath, MessageCircle, Sofa, UtensilsCrossed } from 'lucide-react';
import {
  buildProductPrebookMessage,
  buildWhatsAppUrl,
  products,
  shopGroups,
} from '../data/brand';
import kitchenImg from '../assets/concern-kitchen-grease-clean.webp';
import bathroomImg from '../assets/concern-bathroom-stains-clean.webp';
import livingImg from '../assets/concern-floor-stains-clean.webp';
import { Link } from 'react-router-dom';

const roomMeta = {
  kitchen: {
    icon: UtensilsCrossed,
    image: kitchenImg,
    alt: 'Spotless modern light-stone kitchen countertop in daylight',
    copy: 'For the everyday mess that comes with good food.',
    productNames: ['Natural Dishwash Liquid'],
    number: '01',
  },
  bathroom: {
    icon: Bath,
    image: bathroomImg,
    alt: 'Bright, clean neutral-tiled modern bathroom sink',
    copy: 'Freshness and care for your daily routine.',
    productNames: ['Natural Toilet Cleaner', 'Natural Hand Wash'],
    number: '02',
  },
  'living-space': {
    icon: Sofa,
    image: livingImg,
    alt: 'Clean, sunlit modern pale stone tiled living space floor',
    copy: 'Make your everyday spaces feel beautifully clean.',
    productNames: ['Natural Floor Cleaner', 'Natural Glass Cleaner'],
    number: '03',
  },
};

export default function ShopByRoom() {
  const [activeRoomId, setActiveRoomId] = useState(shopGroups.rooms[0].id);
  const activeRoom =
    shopGroups.rooms.find((r) => r.id === activeRoomId) || shopGroups.rooms[0];
  const activeMeta = roomMeta[activeRoom.id] || roomMeta.kitchen;
  const roomProducts = products.filter((p) =>
    activeRoom.productIds.includes(p.id)
  );

  const handleSelectRoom = (id) => {
    setActiveRoomId(id);
  };

  const kitchen = shopGroups.rooms.find((r) => r.id === 'kitchen') || shopGroups.rooms[0];
  const supportingRooms = shopGroups.rooms.filter((r) => r.id !== kitchen.id);

  return (
    <section
      id="rooms"
      className="border-t border-forest/10 bg-cream-light py-16 sm:py-20 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Editorial Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-earth">
              Clean Every Corner
            </p>
            <h2 className="font-serif text-4xl font-normal leading-[1.06] tracking-[-0.015em] text-forest sm:text-5xl lg:text-6xl">
              Every Room Deserves a Better Clean.
            </h2>
            <p className="mt-5 max-w-lg text-base font-light leading-relaxed text-forest/75">
              Discover the right cleaning essentials for every space in your home.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest underline decoration-forest/30 underline-offset-4 transition-colors hover:text-earth"
          >
            View All 5 Essentials
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric Editorial Room Showcase */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {/* Prominent Featured Room: Kitchen */}
          {(() => {
            const meta = roomMeta[kitchen.id];
            const Icon = meta.icon;
            const isActive = activeRoomId === kitchen.id;

            return (
              <button
                type="button"
                onClick={() => handleSelectRoom(kitchen.id)}
                aria-pressed={isActive}
                className={`group relative flex min-h-[420px] w-full flex-col justify-end overflow-hidden rounded-[2rem] bg-forest-dark text-left shadow-[0_24px_60px_-24px_rgba(15,42,29,0.42)] transition-all duration-500 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 sm:min-h-[500px] lg:col-span-7 lg:min-h-[560px] ${
                  isActive
                    ? 'ring-2 ring-offset-2 ring-offset-cream-light'
                    : ''
                }`}
                style={
                  isActive ? { '--tw-ring-color': kitchen.accent } : undefined
                }
              >
                <img
                  src={meta.image}
                  alt={meta.alt}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0F2A1D]/90 via-[#0F2A1D]/40 to-transparent"
                  aria-hidden="true"
                />

                <div className="relative mb-auto flex w-full items-center justify-between p-6 sm:p-9">
                  <span
                    className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white"
                    style={{ backgroundColor: kitchen.accent }}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {kitchen.label}
                  </span>
                  <span className="rounded-full bg-cream/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-cream backdrop-blur-sm">
                    {meta.number}
                  </span>
                </div>

                <div className="relative p-6 text-cream sm:p-9 lg:p-11">
                  <h3 className="font-serif text-4xl font-normal leading-tight text-cream sm:text-5xl">
                    {kitchen.label}
                  </h3>
                  <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-cream/85 sm:text-base">
                    {meta.copy}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {meta.productNames.map((name) => (
                      <span
                        key={name}
                        className="rounded-full border border-cream/30 bg-cream/10 px-3.5 py-1 text-[11px] font-medium text-cream backdrop-blur-sm"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })()}

          {/* Stacked Supporting Rooms: Bathroom & Living Space */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-7">
            {supportingRooms.map((room) => {
              const meta = roomMeta[room.id] || roomMeta.kitchen;
              const Icon = meta.icon;
              const isActive = activeRoomId === room.id;

              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => handleSelectRoom(room.id)}
                  aria-pressed={isActive}
                  className={`group relative flex min-h-[260px] w-full flex-col justify-end overflow-hidden rounded-[2rem] bg-forest-dark text-left shadow-[0_18px_44px_-22px_rgba(15,42,29,0.4)] transition-all duration-500 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 lg:min-h-[266px] ${
                    isActive
                      ? 'ring-2 ring-offset-2 ring-offset-cream-light'
                      : ''
                  }`}
                >
                  <img
                    src={meta.image}
                    alt={meta.alt}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0F2A1D]/90 via-[#0F2A1D]/45 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="relative mb-auto flex w-full items-center justify-between p-5 sm:p-6">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white"
                      style={{ backgroundColor: room.accent }}
                    >
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      {room.label}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-cream/75">
                      {meta.number}
                    </span>
                  </div>

                  <div className="relative p-5 text-cream sm:p-6">
                    <h3 className="font-serif text-3xl font-normal leading-tight text-cream">
                      {room.label}
                    </h3>
                    <p className="mt-1.5 text-xs font-light leading-relaxed text-cream/85 sm:text-sm">
                      {meta.copy}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {meta.productNames.map((name) => (
                        <span
                          key={name}
                          className="rounded-full border border-cream/25 bg-cream/10 px-3 py-0.5 text-[10px] font-medium text-cream"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Room Filtered Products Bar */}
        <div className="mt-12 rounded-3xl border border-forest/10 bg-cream p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 border-b border-forest/10 pb-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-earth">
                Selected Room — {activeRoom.label}
              </p>
              <p className="mt-1 text-sm font-light text-forest/75">
                {activeMeta.copy}
              </p>
            </div>
            <span className="text-xs font-medium text-forest/55">
              {roomProducts.length} {roomProducts.length === 1 ? 'essential' : 'essentials'}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {roomProducts.map((product) => {
              const waUrl = buildWhatsAppUrl(
                buildProductPrebookMessage(product.name, product.sizes?.[0])
              );
              return (
                <article
                  key={product.id}
                  className="flex items-center gap-4 rounded-2xl border border-forest/10 bg-cream-light p-3.5 transition-shadow hover:shadow-md"
                >
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    width={96}
                    height={96}
                    loading="lazy"
                    decoding="async"
                    className="h-20 w-20 shrink-0 rounded-xl bg-cream-dark p-1.5 object-contain object-center"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="truncate font-serif text-xl font-medium text-forest">
                      {product.name}
                    </h4>
                    <p
                      className="mt-0.5 text-xs font-semibold"
                      style={{ color: product.accentColor }}
                    >
                      {product.hook}
                    </p>
                    {waUrl && (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:text-earth"
                      >
                        <MessageCircle className="h-3 w-3" aria-hidden="true" />
                        Pre-book
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
