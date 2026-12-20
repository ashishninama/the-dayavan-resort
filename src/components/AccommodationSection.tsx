import React from 'react';
import { ArrowRight, Clock, Info } from './Icons';
import { ACCOMMODATION_PHOTO, RESORT_INFO } from '../data/resortData';
import { useReveal } from '../hooks/useReveal';

interface AccommodationSectionProps {
  onEnquireClick: (type: string) => void;
}

export const AccommodationSection: React.FC<AccommodationSectionProps> = ({ onEnquireClick }) => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="accommodation" className="bg-ivory-warm py-20 sm:py-24 lg:py-32">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-[1380px] px-5 sm:px-8 xl:px-12 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Authentic Hospitality View */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden border border-ivory-sand bg-ivory-sand">
              {ACCOMMODATION_PHOTO.url && (
                <img
                  src={ACCOMMODATION_PHOTO.url}
                  alt={ACCOMMODATION_PHOTO.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-luxury hover:scale-[1.03]"
                />
              )}
            </div>
            {ACCOMMODATION_PHOTO.caption && (
              <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                {ACCOMMODATION_PHOTO.caption}
              </p>
            )}
          </div>

          {/* Right: Honest, Elegant Accommodation Narrative */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
                Accommodation
              </span>
            </div>

            <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] font-normal leading-[1.1] text-forest">
              Relax, Refresh &amp; Reconnect
            </h2>

            <p className="mt-5 text-[15px] leading-[1.82] text-ink-soft">
              For wedding families, visiting guests, and overnight stays around your celebration,
              The Dayavan Resort offers convenient on-site accommodation right alongside our event
              spaces in Ahmedabad.
            </p>

            {/* Clean hairline fact table with crisp lining sans numerals */}
            <div className="mt-8 divide-y divide-ivory-sand border-y border-ivory-sand">
              <div className="flex items-center justify-between py-4">
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink-muted">
                  Reported Rooms
                </span>
                <span className="font-sans text-base font-semibold tabular-nums text-forest">
                  Approx. 11–12 rooms*
                </span>
              </div>
              <div className="flex items-center justify-between py-4">
                <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-ink-muted">
                  <Clock className="h-3.5 w-3.5 stroke-[1.5] text-gold-dark" />
                  Standard Check-In
                </span>
                <span className="font-sans text-base font-semibold tabular-nums text-forest">
                  {RESORT_INFO.checkIn}
                </span>
              </div>
              <div className="flex items-center justify-between py-4">
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink-muted">
                  Bookings &amp; Rates
                </span>
                <span className="text-sm text-ink-soft">By direct enquiry</span>
              </div>
            </div>

            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[1.5] text-gold-dark" />
              <span>
                *Approximately 11–12 rooms are reported across public listings, subject to direct
                confirmation with the resort. Please enquire for current room availability,
                details, and tariffs.
              </span>
            </p>

            <div className="mt-9">
              <button
                type="button"
                onClick={() => onEnquireClick('Room Enquiry')}
                className="group inline-flex items-center gap-3 border border-forest bg-forest px-8 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory transition-all duration-300 hover:bg-transparent hover:text-forest"
              >
                Enquire About Rooms
                <ArrowRight className="h-4 w-4 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
