import Products from '../components/Products';
import PreBooking from '../components/PreBooking';
import usePageTitle from './usePageTitle';

export default function ProductsPage() {
  usePageTitle('Products | Zyptol Home');

  return (
    <>
      <Products />
      <PreBooking />
    </>
  );
}
