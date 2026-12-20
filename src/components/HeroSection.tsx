import React, { useState } from 'react';
import { ArrowDownRight, ArrowRight, Star } from './Icons';
import { HERO_TRIPTYCH, RESORT_INFO } from '../data/resortData';

interface HeroSectionProps {
  onPlanEvent: () => void;
}

/**
 * Bright Editorial Split-Canvas Magazine Hero.
 * Keeps all three client-selected photographs at full vivid clarity in an asymmetric right-hand
 * bento showcase, paired with calm travertine typography and interactive panel spotlighting.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ onPlanEvent }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ivory pt-24 sm:pt-28 lg:min-h-[92vh] lg:pt-24 flex items-center"
    >
      {/* Subtle architectural background shape */}
      <div
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-[38%] bg-ivory-warm lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-12 xl:px-12">
        {/* Left Editorial Typography Panel */}
        <div className="lg:col-span-5">
          <div className="hero-rise hero-delay-1 inline-flex items-center gap-3 border border-ivory-sand bg-white px-4 py-1.5">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" />
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-forest">
              {RESORT_INFO.rating} / 5 · {RESORT_INFO.reviewCountDisplay} Google Reviews
            </span>
          </div>

          <h1 className="hero-rise hero-delay-2 mt-7 font-serif text-[clamp(2.6rem,4.7vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.015em] text-forest">
            Where Every Celebration Becomes a{' '}
            <span className="italic font-normal text-gold-dark">Beautiful Memory</span>
          </h1>

          <p className="hero-rise hero-delay-3 mt-6 max-w-lg text-[15px] leading-[1.82] text-ink-soft sm:text-[15.5px]">
            Experience exceptional hospitality, memorable celebrations and delightful dining at The
            Dayavan Resort, Ahmedabad.
          </p>

          <div className="hero-rise hero-delay-4 mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#about"
              className="group inline-flex items-center justify-center gap-3 bg-forest px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory transition-all duration-300 hover:bg-gold hover:text-forest-deep"
            >
              Explore The Resort
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={onPlanEvent}
              className="group inline-flex items-center justify-center gap-3 border border-forest px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-forest transition-all duration-300 hover:bg-ivory-warm"
            >
              Plan Your Event
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Interactive 3-Scene Spotlight Switcher */}
          <div className="hero-rise hero-delay-4 mt-10 border-t border-ivory-sand pt-6">
            <p className="mb-3 text-[9.5px] font-semibold uppercase tracking-[0.28em] text-ink-muted">
              Spotlight View
            </p>
            <div className="flex flex-wrap gap-2">
              {HERO_TRIPTYCH.map((item, idx) => {
                const active = activeIndex === idx;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`border px-3.5 py-2 text-[10.5px] font-medium uppercase tracking-[0.16em] transition-all duration-300 ${
                      active
                        ? 'border-gold bg-forest text-ivory'
                        : 'border-ivory-sand bg-white text-ink-soft hover:border-gold hover:text-forest'
                    }`}
                  >
                    0{idx + 1} · {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Full-Clarity Asymmetric 3-Photo Editorial Collage */}
        <div className="grid grid-cols-12 gap-3.5 sm:gap-4 lg:col-span-7">
          {/* Primary Spotlight Panel */}
          <div className="relative col-span-12 aspect-[16/10] overflow-hidden border border-ivory-sand bg-forest-deep shadow-[0_28px_60px_-32px_rgba(12,34,41,0.35)] sm:col-span-7 sm:aspect-[4/5]">
            <img
              src={HERO_TRIPTYCH[activeIndex].url}
              alt={HERO_TRIPTYCH[activeIndex].alt}
              loading="eager"
              decoding="async"
              className={`h-full w-full object-cover transition-all duration-700 ease-luxury ${
                HERO_TRIPTYCH[activeIndex].imageClassName ?? 'object-center'
              }`}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/80 via-forest-deep/20 to-transparent px-5 pb-5 pt-14">
              <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold-light">
                0{activeIndex + 1} · Featured
              </p>
              <p className="mt-1 font-serif text-2xl text-ivory">
                {HERO_TRIPTYCH[activeIndex].label}
              </p>
            </div>
          </div>

          {/* Stacked Companion Panels (clicking either promotes it to Spotlight!) */}
          <div className="col-span-12 grid grid-cols-2 gap-3.5 sm:col-span-5 sm:grid-cols-1 sm:gap-4">
            {HERO_TRIPTYCH.map((panel, idx) => {
              if (idx === activeIndex) return null;
              return (
                <button
                  key={panel.url}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group relative aspect-[4/3] w-full overflow-hidden border border-ivory-sand bg-forest-deep text-left transition-all duration-300 hover:border-gold sm:aspect-auto sm:h-full"
                  aria-label={`Spotlight ${panel.label}`}
                >
                  <img
                    src={panel.url}
                    alt={panel.alt}
                    loading="eager"
                    className={`h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105 ${
                      panel.imageClassName ?? 'object-center'
                    }`}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/75 to-transparent px-4 pb-3.5 pt-10">
                    <span className="text-[9.5px] font-medium uppercase tracking-[0.24em] text-gold-light">
                      0{idx + 1}
                    </span>
                    <p className="font-serif text-lg leading-tight text-ivory">{panel.label}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
