import Philosophy from '../components/Philosophy';
import WhyChooseUs from '../components/WhyChooseUs';
import usePageTitle from './usePageTitle';

export default function ApproachPage() {
  usePageTitle('Our Approach — Zyptol Home');

  return (
    <>
      <Philosophy />
      <WhyChooseUs />
    </>
  );
}
