import { brand, navLinks } from '../data/brand';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-cream/15 pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center transition-opacity hover:opacity-90"
              aria-label="ZYPTOL HOMES home"
            >
              <img
                src="./assets/zyptol-logo-transparent.png"
                alt="ZYPTOL HOMES"
                className="h-10 w-auto aspect-[3/1] object-contain sm:h-12"
                loading="lazy"
                decoding="async"
              />
            </a>
            <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.24em] text-sage-light/80">
              {brand.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-cream/70">
              Thoughtfully crafted home-care essentials launching {brand.launchDateLabel}.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-sage-light">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-light text-cream/75 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#prebook"
                  className="text-sm font-light text-cream/75 transition-colors hover:text-cream"
                >
                  Pre-book
                </a>
              </li>
            </ul>
          </div>

          {/* Social Column */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-sage-light">
              Connect
            </h3>
            {brand.socials.some((item) => !item.placeholder && item.href && item.href !== '#') ? (
              <ul className="mt-5 space-y-3">
                {brand.socials
                  .filter((item) => !item.placeholder && item.href && item.href !== '#')
                  .map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-light text-cream/75 transition-colors hover:text-cream"
                        aria-label={item.label}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
              </ul>
            ) : (
              <p className="mt-5 text-sm font-light leading-relaxed text-cream/65">
                Official social channels will be announced prior to launch.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs font-light text-cream/55 sm:flex-row sm:items-center">
          <p>
            © {year} {brand.name}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.16em]">
            Launch — {brand.launchDateLabel}
          </p>
        </div>
      </div>
    </footer>
  );
}
