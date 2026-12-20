import { Link } from 'react-router-dom';
import usePageTitle from './usePageTitle';

export default function NotFoundPage() {
  usePageTitle('Page Not Found | Zyptol Home');

  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-6 lg:px-10">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-earth">
          404
        </p>
        <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-forest sm:text-5xl lg:text-6xl">
          This page could not be found.
        </h1>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link to="/" className="btn-primary">
            Back to Home
          </Link>
          <Link to="/products" className="btn-secondary">
            View Products
          </Link>
        </div>
      </div>
    </section>
  );
}
