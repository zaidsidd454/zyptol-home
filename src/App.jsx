import { lazy, Suspense } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import ShopByRoom from './components/ShopByRoom';
import ShopByConcern from './components/ShopByConcern';
import FloatingWhatsApp from './components/FloatingWhatsApp';

// Below-the-fold sections split into async chunks to shrink initial JS payload.
const Philosophy = lazy(() => import('./components/Philosophy'));
const B2BEnquiry = lazy(() => import('./components/B2BEnquiry'));
const BottleLabelAdvertising = lazy(() => import('./components/BottleLabelAdvertising'));
const About = lazy(() => import('./components/About'));
const MissionVision = lazy(() => import('./components/MissionVision'));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs'));
const LaunchCountdown = lazy(() => import('./components/LaunchCountdown'));
const PreBooking = lazy(() => import('./components/PreBooking'));
const Contact = lazy(() => import('./components/Contact'));
const CustomerReviews = lazy(() => import('./components/CustomerReviews'));
const Footer = lazy(() => import('./components/Footer'));

function App() {
  return (
    <div className="min-h-screen bg-cream text-forest-dark">
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <Products />
        <ShopByRoom />
        <ShopByConcern />
        <Suspense fallback={null}>
          <Philosophy />
          <B2BEnquiry />
          <BottleLabelAdvertising />
          <About />
          <MissionVision />
          <WhyChooseUs />
          <LaunchCountdown />
          <PreBooking />
          <Contact />
          <CustomerReviews />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
