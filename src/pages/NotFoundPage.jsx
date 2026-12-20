import { Link } from 'react-router-dom';
import usePageTitle from './usePageTitle';

export default function NotFoundPage() {
  usePageTitle('Page Not Found — Zyptol Home');

  return (
    <section className="bg-cream px-6 py-28 text-center md:py-36">
      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-earth">
        404
      </p>
      <h1 className="font-serif text-4xl font-normal text-forest sm:text-5xl">
        This page is not available.
      </h1>
      <Link
        to="/"
        className="mt-10 inline-flex min-h-[48px] items-center justify-center bg-forest px-8 py-3 text-xs font-medium uppercase tracking-[0.16em] text-cream transition-colors hover:bg-forest-light"
      >
        Back to Home
      </Link>
    </section>
  );
}
