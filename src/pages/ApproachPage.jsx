import Philosophy from '../components/Philosophy';
import ShopByRoom from '../components/ShopByRoom';
import ShopByConcern from '../components/ShopByConcern';
import PreBooking from '../components/PreBooking';
import usePageTitle from './usePageTitle';

export default function ApproachPage() {
  usePageTitle('Our Approach | Zyptol Home');

  return (
    <>
      <Philosophy />
      <ShopByRoom />
      <ShopByConcern />
      <PreBooking />
    </>
  );
}
