import Hero from '../components/Hero';
import LaunchCountdown from '../components/LaunchCountdown';
import PreBooking from '../components/PreBooking';
import CustomerReviews from '../components/CustomerReviews';

export default function HomePage() {
  return (
    <>
      <Hero />
      <LaunchCountdown />
      <PreBooking />
      <CustomerReviews />
    </>
  );
}
