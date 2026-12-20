import React from 'react';
import { ArrowRight } from './Icons';
import { DINING_PHOTOS } from '../data/resortData';
import { useReveal } from '../hooks/useReveal';

interface DiningSectionProps {
  onEnquireClick: (type: string) => void;
}

const CUISINES = [
  {
    name: 'North Indian',
    note: 'Rich, comforting vegetarian classics prepared for family tables and celebratory feasts.',
  },
  {
    name: 'Chinese',
    note: 'Popular Indo-Chinese favourites crafted to suit every generation at the gathering.',
  },
  {
    name: 'Italian',
    note: 'Crowd-pleasing vegetarian Italian-inspired selections for contemporary menus.',
  },
  {
    name: 'Mexican',
    note: 'Vibrant, flavourful vegetarian choices that bring variety to celebration dining.',
  },
  {
    name: 'Thai',
    note: 'Aromatic Thai-inspired vegetarian notes thoughtfully added to multi-cuisine spreads.',
  },
];

export const DiningSection: React.FC<DiningSectionProps> = ({ onEnquireClick }) => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="dining" className="bg-white py-20 sm:py-24 lg:py-32">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-[1380px] px-5 sm:px-8 xl:px-12 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Menu-style Cuisine Index */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
                Pure Vegetarian Dining
              </span>
            </div>

            <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] font-normal leading-[1.1] text-forest">
              A Delightful Culinary Experience
            </h2>

            <p className="mt-5 text-[15px] leading-[1.82] text-ink-soft">
              Enjoy a variety of vegetarian culinary experiences with flavours inspired by Indian
              and international cuisines.
            </p>

            {/* Editorial menu-ruled list with normal lining numbers */}
            <div className="mt-8 border-t border-ivory-sand">
              {CUISINES.map((cuisine, idx) => (
                <div
                  key={cuisine.name}
                  className="flex items-baseline gap-5 border-b border-ivory-sand py-3.5"
                >
                  <span className="w-6 shrink-0 font-sans text-xs font-semibold tabular-nums text-gold-dark">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-[23px] font-normal leading-tight text-forest">
                      {cuisine.name}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">
                      {cuisine.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onEnquireClick('Dining Enquiry')}
                className="editorial-link text-[11px] font-semibold uppercase tracking-[0.22em] text-forest hover:text-gold-dark"
              >
                Enquire About Dining &amp; Catering
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right: Flush Symmetrical 2-Photo Food Showcase */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden border border-ivory-sand bg-ivory-warm sm:aspect-[4/5]">
              {DINING_PHOTOS[0]?.url && (
                <img
                  src={DINING_PHOTOS[0].url}
                  alt={DINING_PHOTOS[0].alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-luxury hover:scale-[1.03]"
                />
              )}
            </div>
            <div className="aspect-[4/3] overflow-hidden border border-ivory-sand bg-ivory-warm sm:aspect-[4/5]">
              {DINING_PHOTOS[1]?.url && (
                <img
                  src={DINING_PHOTOS[1].url}
                  alt={DINING_PHOTOS[1].alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-luxury hover:scale-[1.04]"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
