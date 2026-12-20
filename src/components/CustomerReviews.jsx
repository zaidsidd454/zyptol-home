import { MessageCircle } from 'lucide-react';
import { brand, buildWhatsAppUrl } from '../data/brand';

// Populate with genuine, verified customer reviews after the 4 January 2027 launch.
// Example entry:
// {
//   id: 'unique-id',
//   name: 'Customer Name',
//   verified: true,
//   rating: 5,
//   product: 'Natural Floor Cleaner',
//   quote: 'Genuine customer feedback...',
//   photo: null,
// }
const reviews = [];

function ReviewCard({ review }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-forest/10 bg-cream-light p-6 shadow-sm">
      {review.rating ? (
        <p className="text-xs font-medium tracking-[0.12em] text-earth" aria-label={`${review.rating} out of 5 stars`}>
          {'★'.repeat(review.rating)}
        </p>
      ) : null}
      <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-forest/85">
        “{review.quote}”
      </p>
      <div className="mt-5 flex items-center gap-3 border-t border-forest/10 pt-4">
        {review.photo ? (
          <img
            src={review.photo}
            alt={review.name}
            width={40}
            height={40}
            loading="lazy"
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : null}
        <div>
          <p className="font-serif text-lg leading-tight text-forest">{review.name}</p>
          <p className="text-[11px] uppercase tracking-[0.14em] text-forest/60">
            {review.product}
            {review.verified ? ' · Verified' : ''}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function CustomerReviews() {
  const waUrl = buildWhatsAppUrl(brand.whatsapp.generalMessage);

  return (
    <section
      id="reviews"
      className="border-t border-forest/10 bg-cream py-16 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-earth">
          Community Voices
        </p>
        <h2 className="font-serif text-4xl font-normal leading-tight text-forest sm:text-5xl">
          A Little Love for Your Home
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm font-light leading-relaxed text-forest/75 sm:text-base">
          Thoughtful home care deserves thoughtful words. Discover what makes a home feel special.
        </p>

        {reviews.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-forest/10 bg-cream-light px-7 py-12 shadow-[0_18px_46px_-22px_rgba(23,61,43,0.18)] sm:px-12 sm:py-14">
            <h3 className="font-serif text-2xl font-normal text-forest sm:text-3xl">
              Your experience will be part of our story.
            </h3>
            <p className="mx-auto mt-4 max-w-md text-sm font-light leading-relaxed text-forest/75 sm:text-base">
              We&apos;re getting ready to bring a gentler approach to everyday home care. Be among the first to share your experience after launch.
            </p>
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest/35 px-7 py-3 text-xs font-medium uppercase tracking-[0.16em] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Connect with Us on WhatsApp
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
