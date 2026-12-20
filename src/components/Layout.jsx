import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AnnouncementBar from './AnnouncementBar';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingWhatsApp from './FloatingWhatsApp';
import ScrollToTop from './ScrollToTop';

// Shared shell for every route: announcement bar, navbar, page content, footer, WhatsApp button.
// The Home hero already reserves space for the fixed header; inner pages get it here
// (announcement bar 44px + navbar 80px = 124px).
export default function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div className="min-h-screen bg-cream text-forest-dark">
      <ScrollToTop />
      <AnnouncementBar />
      <Navbar />
      <main
        className={
          isHome
            ? 'pb-[72px] md:pb-0'
            : 'pt-[124px] [&>*:first-child:is(section)]:!pt-14 md:[&>*:first-child:is(section)]:!pt-20'
        }
      >
        <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp hideOnMobile={isHome} />
    </div>
  );
}
