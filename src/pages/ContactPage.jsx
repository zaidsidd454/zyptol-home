import Contact from '../components/Contact';
import B2BEnquiry from '../components/B2BEnquiry';
import BottleLabelAdvertising from '../components/BottleLabelAdvertising';
import PreBooking from '../components/PreBooking';
import usePageTitle from './usePageTitle';

export default function ContactPage() {
  usePageTitle('Contact Us | Zyptol Home');

  return (
    <>
      <Contact />
      <B2BEnquiry />
      <BottleLabelAdvertising />
      <PreBooking />
    </>
  );
}
