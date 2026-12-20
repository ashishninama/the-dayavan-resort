import React from 'react';
import { Star } from './Icons';
import { RESORT_INFO } from '../data/resortData';

export const HighlightRibbon: React.FC = () => {
  const items = [
    {
      label: 'Guest Rating',
      value: (
        <span className="inline-flex items-center gap-2">
          <span>{RESORT_INFO.rating} / 5</span>
          <Star className="h-3.5 w-3.5 fill-gold-light text-gold-light" />
        </span>
      ),
      detail: `${RESORT_INFO.reviewCountDisplay} Google reviews`,
    },
    {
      label: 'Check-In Time',
      value: RESORT_INFO.checkIn,
      detail: 'Direct room enquiries',
    },
    {
      label: 'Culinary Style',
      value: 'Pure Vegetarian',
      detail: '5 multi-cuisine traditions',
    },
    {
      label: 'Location',
      value: 'SP Ring Road, Odhav',
      detail: 'Ahmedabad, Gujarat – 382430',
    },
  ];

  return (
    <section id="at-a-glance" aria-label="Resort highlights" className="bg-forest text-ivory">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-ivory/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {items.map((item, idx) => (
          <div
            key={item.label}
            className={`px-6 py-7 sm:px-8 xl:px-10 ${
              idx >= 2 ? 'sm:border-t sm:border-ivory/10 lg:border-t-0' : ''
            } ${idx % 2 === 1 ? 'sm:border-l sm:border-ivory/10 lg:border-l-0' : ''}`}
          >
            <p className="text-[9.5px] font-medium uppercase tracking-[0.28em] text-gold-light">
              {item.label}
            </p>
            <p className="mt-2 font-sans text-2xl font-semibold tabular-nums leading-tight text-ivory">
              {item.value}
            </p>
            <p className="mt-1.5 text-xs text-ivory/65">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
