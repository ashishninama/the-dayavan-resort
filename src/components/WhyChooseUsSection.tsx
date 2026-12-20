import React from 'react';
import {
  Building2,
  HeartHandshake,
  Leaf,
  MapPin,
  Sparkles,
} from './Icons';
import { useReveal } from '../hooks/useReveal';

const PILLARS = [
  {
    icon: Building2,
    title: 'Versatile Event Spaces',
    description:
      'Open-air outdoor lawns and indoor banquet settings suited for both intimate gatherings and grand celebrations.',
  },
  {
    icon: Leaf,
    title: 'Pure Vegetarian Dining',
    description:
      'Thoughtfully prepared vegetarian multi-cuisine dining inspired by Indian and international flavours.',
  },
  {
    icon: Sparkles,
    title: 'Celebration-Friendly Environment',
    description:
      'A welcoming setting tailored for weddings, receptions, haldi functions, Garba nights, and family milestones.',
  },
  {
    icon: MapPin,
    title: 'Convenient Ahmedabad Location',
    description:
      'Accessible right along Sardar Patel Ring Road near Odhav, making guest arrivals smooth across the city.',
  },
  {
    icon: HeartHandshake,
    title: 'Hospitality & Guest Experience',
    description:
      'Warm, approachable service centered on helping hosts and families feel comfortable from arrival to farewell.',
  },
];

export const WhyChooseUsSection: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="why-choose-us"
      className="border-t border-ivory-sand bg-ivory-warm py-20 sm:py-24 lg:py-28"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-[1380px] px-5 sm:px-8 xl:px-12 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl">
          <div className="flex items-center gap-4">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-dark">
              Why Choose Us
            </span>
          </div>
          <h2 className="mt-5 font-serif text-[clamp(2.15rem,3.5vw,3.25rem)] font-normal leading-[1.1] text-forest">
            Thoughtful Hospitality at Every Step
          </h2>
        </div>

        {/* Hairline editorial grid — clean, unboxed, architectural */}
        <div className="mt-14 grid grid-cols-1 border-t border-ivory-sand md:grid-cols-2 lg:grid-cols-5">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`border-b border-ivory-sand py-8 md:pr-8 lg:border-b-0 lg:px-7 lg:py-9 ${
                  idx === 0 ? 'lg:pl-0' : 'lg:border-l lg:border-ivory-sand'
                } ${idx === PILLARS.length - 1 ? 'lg:pr-0' : ''}`}
              >
                <Icon className="h-6 w-6 stroke-[1.25] text-gold-dark" aria-hidden="true" />
                <h3 className="mt-5 font-serif text-[23px] font-normal leading-[1.2] text-forest">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.75] text-ink-soft">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
