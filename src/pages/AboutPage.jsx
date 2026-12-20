import About from '../components/About';
import MissionVision from '../components/MissionVision';
import usePageTitle from './usePageTitle';

export default function AboutPage() {
  usePageTitle('About Us — Zyptol Home');

  return (
    <>
      <About />
      <MissionVision />
    </>
  );
}
