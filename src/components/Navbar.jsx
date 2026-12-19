import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { brand, navLinks } from '../data/brand';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-cream/95 border-b border-forest/10 backdrop-blur-sm'
          : 'bg-cream/70 border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Official Brand Logo */}
        <a
          href="#top"
          className="flex shrink-0 items-center transition-opacity hover:opacity-85"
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

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.18em] text-forest/75 transition-colors hover:text-forest"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-6 md:flex">
          <a
            href="#prebook"
            className="border border-forest bg-forest px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-cream transition-colors hover:bg-forest-light"
          >
            Pre-book Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center text-forest md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-forest/10 bg-cream px-6 pb-8 pt-6 md:hidden"
        >
          <ul className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleNavClick}
                  className="block font-serif text-2xl text-forest transition-colors hover:text-earth"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <a
              href="#products"
              onClick={handleNavClick}
              className="w-full bg-forest px-6 py-3 text-center text-xs font-medium uppercase tracking-[0.16em] text-cream"
            >
              Products
            </a>
            <a
              href="#prebook"
              onClick={handleNavClick}
              className="w-full border border-forest/30 px-6 py-3 text-center text-xs font-medium uppercase tracking-[0.16em] text-forest"
            >
              Pre-book Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
