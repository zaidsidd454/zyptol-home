import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { brand, navLinks, buildWhatsAppUrl } from '../data/brand';

// Inline guards: global CSS in properties ko override nahi kar paayega.
const listStyle = {
  display: 'flex',
  flexDirection: 'column',
  position: 'static',
  width: '100%',
  margin: 0,
  padding: 0,
  listStyle: 'none',
};

const itemStyle = {
  display: 'block',
  position: 'static',
  width: '100%',
  margin: 0,
  padding: 0,
  float: 'none',
};

const linkStyle = {
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'row',
  position: 'static',
  width: '100%',
  gap: '0.75rem',
  transform: 'none',
};

// navLinks mein optional `icon` (lucide component) ho sakta hai.
function NavIcon({ icon: Icon }) {
  if (!Icon || (typeof Icon !== 'function' && typeof Icon !== 'object')) return null;
  return (
    <Icon
      className="h-5 w-5 shrink-0 stroke-[1.6] text-earth"
      style={{ position: 'static', flexShrink: 0 }}
      aria-hidden="true"
    />
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const waUrl = buildWhatsAppUrl(brand.whatsapp.generalMessage);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Esc se band + desktop width (768px+) par auto-close
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e) => {
      if (e.matches) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    mq.addEventListener?.('change', onChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener?.('change', onChange);
    };
  }, [mobileOpen]);

  // Menu khula ho to peeche ka page scroll na ho
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  // Close the drawer whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Logo: if already on the homepage, scroll back to the top.
  const handleLogoClick = () => {
    closeMenu();
    if (pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-11 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-cream/95 border-b border-forest/10 backdrop-blur-sm'
          : 'bg-cream/70 border-b border-transparent'
      }`}
    >
      {/* Header: fixed, height 80px (h-20), announcement bar (44px) ke neeche */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Official Brand Logo */}
        <Link
          to="/"
          onClick={handleLogoClick}
          className="flex shrink-0 items-center transition-opacity hover:opacity-85"
          aria-label="ZYPTOL HOMES home"
        >
          <img
            src="/assets/zyptol-logo-transparent.png"
            alt="ZYPTOL HOMES"
            className="h-9 w-auto aspect-[3/1] object-contain sm:h-10 md:h-11"
            loading="eager"
            decoding="async"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 md:flex lg:gap-8 xl:gap-10" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === '/'}
              className={({ isActive }) =>
                `border-b pb-1 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors hover:text-forest lg:text-xs lg:tracking-[0.18em] ${
                  isActive
                    ? 'border-earth text-forest'
                    : 'border-transparent text-forest/75'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            to="/contact#prebook"
            className="border border-forest bg-forest px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-cream transition-colors hover:bg-forest-light"
          >
            Pre-book Now
          </Link>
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

      {/* Mobile Drawer: bar (44px) + header (80px) = 124px ke neeche */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 top-[124px] flex flex-col overflow-y-auto overscroll-contain border-t border-forest/10 bg-cream px-6 pt-4 md:hidden"
          style={{
            maxHeight: 'calc(100dvh - 124px)',
            paddingBottom: 'max(2rem, env(safe-area-inset-bottom))',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          <ul style={listStyle}>
            {navLinks.map((link) => (
              <li key={link.href} style={itemStyle} className="border-b border-forest/10 last:border-b-0">
                <NavLink
                  to={link.href}
                  end={link.href === '/'}
                  onClick={closeMenu}
                  style={linkStyle}
                  className={({ isActive }) =>
                    `min-h-[52px] py-3 font-serif text-2xl leading-tight transition-colors hover:text-earth ${
                      isActive ? 'text-earth' : 'text-forest'
                    }`
                  }
                >
                  <NavIcon icon={link.icon} />
                  <span className="min-w-0 flex-1 break-words">{link.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Buttons: links ke neeche, vertical column */}
          <div className="mt-6 flex w-full flex-col gap-3" style={{ position: 'static' }}>
            <Link
              to="/contact#prebook"
              onClick={closeMenu}
              style={{ display: 'flex', position: 'static', width: '100%' }}
              className="min-h-[48px] items-center justify-center bg-forest px-6 py-3 text-center text-xs font-medium uppercase tracking-[0.16em] text-cream"
            >
              Pre-book Now
            </Link>
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                style={{ display: 'flex', position: 'static', width: '100%' }}
                className="min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest/30 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-forest"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}