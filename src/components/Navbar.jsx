import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { brand, buildWhatsAppUrl } from '../data/brand';

const primaryLinks = [
  { label: 'Shop', href: '#products' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Concerns', href: '#concerns' },
  { label: 'B2B', href: '#b2b' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const waUrl = buildWhatsAppUrl(brand.whatsapp.defaultMessage);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-forest/10 bg-cream/95 backdrop-blur-md'
          : 'border-b border-transparent bg-cream/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 lg:px-10">
        {/* LEFT: Official Brand Logo */}
        <a
          href="#top"
          onClick={handleNavClick}
          className="flex shrink-0 items-center transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
          aria-label="ZYPTOL HOMES home"
        >
          <img
            src="./assets/zyptol-logo-transparent.png"
            alt="ZYPTOL HOMES"
            className="h-9 w-auto aspect-[3/1] object-contain sm:h-10 md:h-11"
            loading="eager"
            decoding="async"
          />
        </a>

        {/* CENTER: Desktop Navigation */}
        <nav
          className="hidden items-center gap-8 lg:flex xl:gap-10"
          aria-label="Primary navigation"
        >
          {primaryLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.18em] text-forest/75 transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* RIGHT: Desktop WhatsApp Pre-book CTA */}
        <div className="hidden items-center lg:flex">
          {waUrl ? (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-forest-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
            >
              <MessageCircle className="h-3.5 w-3.5 text-sage-light" aria-hidden="true" />
              Pre-book on WhatsApp
            </a>
          ) : (
            <a
              href="#prebook"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-forest-light"
            >
              Pre-book Now
            </a>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-forest transition-colors hover:bg-forest/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest lg:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Full-Screen Navigation Drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 flex flex-col bg-cream transition-all duration-300 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex h-20 items-center justify-between border-b border-forest/10 px-5 sm:px-6">
          <a
            href="#top"
            onClick={handleNavClick}
            className="flex shrink-0 items-center"
            aria-label="ZYPTOL HOMES home"
          >
            <img
              src="./assets/zyptol-logo-transparent.png"
              alt="ZYPTOL HOMES"
              className="h-9 w-auto aspect-[3/1] object-contain sm:h-10"
              loading="eager"
              decoding="async"
            />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-forest transition-colors hover:bg-forest/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Links */}
        <nav
          aria-label="Mobile navigation"
          className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-10"
        >
          <ul className="flex flex-col divide-y divide-forest/10">
            {primaryLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleNavClick}
                  className="block py-5 font-serif text-3xl font-normal text-forest transition-colors hover:text-[#B8653B]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-10 space-y-3">
            {waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-forest-light"
              >
                <MessageCircle className="h-4 w-4 text-sage-light" aria-hidden="true" />
                Pre-book on WhatsApp
              </a>
            ) : (
              <a
                href="#prebook"
                onClick={handleNavClick}
                className="flex min-h-[52px] w-full items-center justify-center rounded-full bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream"
              >
                Pre-book Now
              </a>
            )}
            <p className="text-center text-[11px] uppercase tracking-[0.18em] text-forest/55">
              Launching {brand.launchDateLabel}
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
