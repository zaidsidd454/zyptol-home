import { Link } from 'react-router-dom';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { brand, buildWhatsAppUrl } from '../data/brand';

export default function Footer() {
  const year = new Date().getFullYear();
  const waUrl = buildWhatsAppUrl(brand.whatsapp.generalMessage);

  return (
    <footer className="bg-forest-dark text-cream">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-20 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-cream/15 pb-16 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center transition-opacity hover:opacity-90"
              aria-label="ZYPTOL HOMES home"
            >
              <img
                src="/assets/zyptol-logo-transparent.png"
                alt="ZYPTOL HOMES"
                className="h-10 w-auto aspect-[3/1] object-contain sm:h-12"
                loading="lazy"
                decoding="async"
              />
            </Link>
            <p className="mt-5 font-serif text-2xl font-normal italic text-cream/90">
              A Better Kind of Clean.
            </p>
            <p className="mt-3 max-w-xs text-xs font-light uppercase tracking-[0.18em] text-sage-light/75">
              Launching {brand.launchDateLabel}
            </p>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage-light">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-sm font-light text-cream/75 transition-colors hover:text-cream"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-sm font-light text-cream/75 transition-colors hover:text-cream"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-sm font-light text-cream/75 transition-colors hover:text-cream"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/our-approach"
                  className="text-sm font-light text-cream/75 transition-colors hover:text-cream"
                >
                  Our Approach
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Business */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage-light">
              Business
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/contact#b2b"
                  className="text-sm font-light text-cream/75 transition-colors hover:text-cream"
                >
                  B2B Enquiry
                </Link>
              </li>
              <li>
                <Link
                  to="/contact#partnerships"
                  className="text-sm font-light text-cream/75 transition-colors hover:text-cream"
                >
                  Bottle Label Advertising
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage-light">
              Connect
            </h3>
            <ul className="mt-5 space-y-3">
              {waUrl && (
                <li>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-light text-cream/75 transition-colors hover:text-cream"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-sage-light" aria-hidden="true" />
                    WhatsApp Enquiry
                  </a>
                </li>
              )}
              <li>
                <Link
                  to="/contact"
                  className="text-sm font-light text-cream/75 transition-colors hover:text-cream"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Back to Top Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs font-light text-cream/55 sm:flex-row sm:items-center">
          <p>
            © {year} {brand.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-cream/75 transition-colors hover:text-cream"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
