import React from 'react';
import { ArrowUpRight, Star } from './Icons';
import { type ResortInfo, type ReviewItem } from '../data/resortData';
import { useReveal } from '../hooks/useReveal';

interface ReviewsSectionProps {
  reviews: ReviewItem[];
  resortInfo: ResortInfo;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ reviews, resortInfo }) => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="reviews"
      className="border-t border-ivory-sand bg-white py-20 sm:py-24 lg:py-32"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-[1380px] px-5 sm:px-8 xl:px-12 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Verified Rating Summary */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
                Google Reviews
              </span>
            </div>

            <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.5vw,3.25rem)] font-normal leading-[1.1] text-forest">
              What Our Guests Say
            </h2>

            <div className="mt-8 border-y border-ivory-sand py-7">
              <div className="flex items-baseline gap-2">
                <span className="font-sans text-5xl font-semibold tabular-nums leading-none text-forest">
                  {resortInfo.rating}
                </span>
                <span className="font-sans text-xl font-medium text-ink-muted">/ 5</span>
              </div>

              <div className="mt-3 flex items-center gap-1" aria-label="4.1 out of 5 stars">
                {[1, 2, 3, 4].map((star) => (
                  <Star key={star} className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
                ))}
                <Star className="h-4 w-4 fill-gold/25 text-gold" aria-hidden="true" />
              </div>

              <p className="mt-3 text-sm text-ink-soft">
                Based on approximately <strong className="font-medium text-ink">1,700</strong>{' '}
                Google reviews ({resortInfo.exactReviewCount} listed).
              </p>
            </div>

            <div className="mt-8">
              <a
                href={resortInfo.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 border border-forest px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-forest transition-all duration-300 hover:bg-forest hover:text-ivory"
              >
                View Google Reviews
                <ArrowUpRight className="h-4 w-4 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right: Authentic Guest Quotes */}
          <div className="flex flex-col justify-center divide-y divide-ivory-sand border-y border-ivory-sand lg:col-span-8">
            {reviews.map((review) => (
              <blockquote key={review.id} className="py-6 sm:py-7">
                <div className="mb-2.5 flex items-center gap-1" aria-label={`${review.rating} out of 5`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < Math.round(review.rating)
                          ? 'fill-gold text-gold'
                          : 'text-ivory-sand'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="font-serif text-[clamp(1.08rem,1.45vw,1.3rem)] font-normal italic leading-[1.6] text-forest">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <footer className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] uppercase tracking-[0.2em] text-ink-muted">
                  <span>{review.attribution}</span>
                  {review.date && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{review.date}</span>
                    </>
                  )}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
