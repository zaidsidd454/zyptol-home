import Products from '../components/Products';
import ShopByRoom from '../components/ShopByRoom';
import ShopByConcern from '../components/ShopByConcern';
import usePageTitle from './usePageTitle';

export default function ProductsPage() {
  usePageTitle('Products — Zyptol Home');

  return (
    <>
      <Products />
      <ShopByRoom />
      <ShopByConcern />
    </>
  );
}
