import Hero from '../components/Hero';
import FeaturedProducts from '../components/FeaturedProducts';
import BrandIntro from '../components/BrandIntro';
import LaunchCountdown from '../components/LaunchCountdown';
import CustomerReviews from '../components/CustomerReviews';
import PreBooking from '../components/PreBooking';
import usePageTitle from './usePageTitle';

export default function HomePage() {
  usePageTitle('Zyptol Home — Calm, Considered Home Care');

  return (
    <>
      <Hero />
      <FeaturedProducts />
      <BrandIntro />
      <LaunchCountdown />
      <CustomerReviews />
      <PreBooking />
    </>
  );
}
