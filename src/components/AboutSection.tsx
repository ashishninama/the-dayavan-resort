import React from 'react';
import { ArrowRight } from './Icons';
import { ABOUT_PHOTOS } from '../data/resortData';
import { useReveal } from '../hooks/useReveal';

const HIGHLIGHTS = [
  'Beautiful outdoor spaces suited for open-air gatherings',
  'Indoor banquet facilities for intimate and formal functions',
  'Pure vegetarian multi-cuisine dining experiences',
  'Warm, family-friendly environment for all generations',
  'Thoughtful event and celebration arrangements',
];

export const AboutSection: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="about" className="bg-ivory py-20 sm:py-24 lg:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-[1380px] px-5 sm:px-8 xl:px-12 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Balanced Editorial Photo Stack */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden border border-ivory-sand bg-ivory-warm sm:col-span-7 sm:aspect-[4/5]">
              <img
                src={ABOUT_PHOTOS.primary.url}
                alt={ABOUT_PHOTOS.primary.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1100ms] ease-luxury hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-col gap-4 sm:col-span-5">
              <div className="aspect-[4/3] overflow-hidden border border-ivory-sand bg-ivory-warm">
                <img
                  src={ABOUT_PHOTOS.secondary.url}
                  alt={ABOUT_PHOTOS.secondary.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-luxury hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between border border-ivory-sand bg-white p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
                  Ahmedabad · Gujarat
                </p>
                <div className="mt-4">
                  <p className="font-sans text-3xl font-semibold tabular-nums leading-none text-forest">
                    4.1 / 5
                  </p>
                  <p className="mt-1.5 text-xs text-ink-muted">
                    Rated across approx. 1,700 Google reviews
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
                About The Resort
              </span>
            </div>

            <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] font-normal leading-[1.1] text-forest">
              An Experience Beyond Expectations
            </h2>

            <p className="mt-6 text-[15px] leading-[1.82] text-ink-soft">
              Set along Sardar Patel Ring Road in Odhav, Ahmedabad, The Dayavan Resort brings
              together welcoming hospitality, versatile gathering spaces, and comforting pure
              vegetarian dining in a calm, celebration-ready environment.
            </p>

            <p className="mt-4 text-[15px] leading-[1.82] text-ink-soft">
              Whether you are planning a traditional wedding ceremony, a lively family milestone,
              an evening reception, or a relaxed gathering with loved ones, our property offers
              the warmth, convenience, and attentive care that make occasions feel effortless.
            </p>

            <ul className="mt-8 divide-y divide-ivory-sand border-y border-ivory-sand">
              {HIGHLIGHTS.map((item, idx) => (
                <li key={item} className="flex items-center gap-4 py-3 text-sm text-ink">
                  <span className="w-6 shrink-0 font-sans text-xs font-semibold tabular-nums text-gold-dark">
                    0{idx + 1}
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="#experiences"
                className="editorial-link text-[11px] font-semibold uppercase tracking-[0.22em] text-forest hover:text-gold-dark"
              >
                Discover Our Spaces
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
