import React from 'react';
import { ArrowRight } from './Icons';
import { WEDDING_PHOTO } from '../data/resortData';
import { useReveal } from '../hooks/useReveal';

interface WeddingsSectionProps {
  onEnquireClick: (type: string) => void;
}

const OCCASIONS = [
  {
    title: 'Wedding Ceremonies',
    note: 'Traditional rituals and family gatherings hosted with warmth and grace.',
  },
  {
    title: 'Reception Functions',
    note: 'Evening celebrations with dining, stage arrangements, and open skies.',
  },
  {
    title: 'Haldi Celebrations',
    note: 'Daytime pre-wedding festivities filled with colour, music, and joy.',
  },
  {
    title: 'Navratri & Garba Events',
    note: 'Festive evenings designed for lively community and family celebrations.',
  },
  {
    title: 'Birthday Celebrations',
    note: 'Milestone birthdays and joyful get-togethers for all age groups.',
  },
  {
    title: 'Corporate Gatherings',
    note: 'Team events, formal meetings, and annual dinners off SP Ring Road.',
  },
];

export const WeddingsSection: React.FC<WeddingsSectionProps> = ({ onEnquireClick }) => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="weddings"
      className="relative overflow-hidden bg-forest-deep py-20 text-ivory sm:py-24 lg:py-32"
    >
      {/* Subtle architectural botanical linework accent */}
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full border border-gold/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-24 h-[380px] w-[380px] rounded-full border border-gold/10"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`reveal relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 xl:px-12 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative & Occasions Index */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gold-light" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-light">
                Weddings &amp; Events
              </span>
            </div>

            <h2 className="mt-5 font-serif text-[clamp(2.25rem,3.9vw,3.6rem)] font-normal leading-[1.08] text-ivory">
              Celebrate Your Special Moments With Us
            </h2>

            <p className="mt-6 max-w-xl text-[15px] leading-[1.85] text-ivory/80">
              From beautiful wedding celebrations to memorable family gatherings, The Dayavan
              Resort offers versatile spaces to bring your special occasions to life.
            </p>

            {/* Hairline-divided occasions index (no boxes/cards) */}
            <div className="mt-10 grid grid-cols-1 border-t border-ivory/15 sm:grid-cols-2 sm:gap-x-10">
              {OCCASIONS.map((item) => (
                <div key={item.title} className="border-b border-ivory/15 py-5">
                  <h3 className="font-serif text-[22px] font-normal text-gold-pale">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ivory/70">{item.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onEnquireClick('Wedding Enquiry')}
                className="group inline-flex items-center gap-3 bg-gold px-8 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-forest-deep transition-all duration-300 hover:bg-ivory"
              >
                Enquire About Your Event
                <ArrowRight className="h-4 w-4 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <span className="text-xs italic text-ivory/65">
                Space details &amp; availability confirmed directly on enquiry.
              </span>
            </div>
          </div>

          {/* Right Large Vertical Editorial Photograph */}
          <div className="lg:col-span-6 lg:pt-4">
            <div className="relative">
              <div className="aspect-[16/10] w-full overflow-hidden bg-forest">
                {WEDDING_PHOTO.url && (
                  <img
                    src={WEDDING_PHOTO.url}
                    alt={WEDDING_PHOTO.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-luxury hover:scale-[1.03]"
                  />
                )}
              </div>
              <div
                className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full border border-gold/30 lg:block"
                aria-hidden="true"
              />
            </div>
            {WEDDING_PHOTO.caption && (
              <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-gold-light/80">
                {WEDDING_PHOTO.caption}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
