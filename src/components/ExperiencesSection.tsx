import React, { useState } from 'react';
import { ArrowRight } from './Icons';
import { EXPERIENCES } from '../data/resortData';
import { useReveal } from '../hooks/useReveal';

interface ExperiencesSectionProps {
  onEnquireClick: (type: string) => void;
}

export const ExperiencesSection: React.FC<ExperiencesSectionProps> = ({ onEnquireClick }) => {
  const { ref, isVisible } = useReveal(0.1);
  const [activeId, setActiveId] = useState(EXPERIENCES[0].id);

  const activeIndex = Math.max(
    0,
    EXPERIENCES.findIndex((item) => item.id === activeId)
  );
  const active = EXPERIENCES[activeIndex];

  return (
    <section
      id="experiences"
      className="border-t border-ivory-sand bg-white py-20 sm:py-24 lg:py-28"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-[1380px] px-5 sm:px-8 xl:px-12 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-ivory-sand pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
                Experiences &amp; Facilities
              </span>
            </div>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] font-normal leading-[1.1] text-forest">
              Spaces Crafted for Gathering, Dining &amp; Rest
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.8] text-ink-soft">
            Select any category below to view the corresponding space, short overview, and direct
            enquiry action.
          </p>
        </div>

        {/* Evenly aligned 6-column symmetric tab bar — zero horizontal scrollbars on desktop */}
        <div
          role="tablist"
          aria-label="Resort experiences"
          className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
        >
          {EXPERIENCES.map((item, idx) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(item.id)}
                className={`flex flex-col items-start border px-4 py-3.5 text-left transition-all duration-300 ${
                  isSelected
                    ? 'border-forest bg-forest text-ivory'
                    : 'border-ivory-sand bg-ivory text-ink-soft hover:border-gold hover:text-forest'
                }`}
              >
                <span
                  className={`font-sans text-[11px] font-semibold tabular-nums tracking-[0.12em] ${
                    isSelected ? 'text-gold-light' : 'text-gold-dark'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="mt-1 text-[10px] uppercase tracking-[0.18em] opacity-75">
                  {item.kicker}
                </span>
                <span className="mt-1 font-serif text-[17px] leading-snug">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Balanced Split Spotlight Panel */}
        <div
          key={active.id}
          className="animate-fade-in mt-6 grid grid-cols-1 overflow-hidden border border-ivory-sand bg-ivory lg:grid-cols-12"
        >
          <div className="aspect-[16/10] w-full overflow-hidden bg-ivory-warm lg:col-span-7 lg:aspect-[16/10]">
            <img
              src={active.image}
              alt={active.imageAlt}
              loading="lazy"
              className={`h-full w-full object-cover transition-transform duration-[1100ms] ease-luxury hover:scale-[1.03] ${
                active.imagePosition ?? 'object-center'
              }`}
            />
          </div>

          <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-5 lg:p-12">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-sans text-xs font-semibold tabular-nums tracking-[0.14em] text-gold-dark">
                  0{activeIndex + 1}
                </span>
                <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-ink-muted">
                  {active.kicker}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-[clamp(1.95rem,2.8vw,2.65rem)] font-normal leading-[1.12] text-forest">
                {active.title}
              </h3>

              <p className="mt-4 text-[15px] leading-[1.82] text-ink-soft">
                {active.description}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ivory-sand pt-6">
              {active.href ? (
                <a
                  href={active.href}
                  className="group inline-flex items-center gap-3 bg-forest px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-gold hover:text-forest-deep"
                >
                  {active.ctaLabel}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onEnquireClick(active.enquiryType)}
                  className="group inline-flex items-center gap-3 bg-forest px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-gold hover:text-forest-deep"
                >
                  {active.ctaLabel}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              )}

              <span className="font-sans text-xs font-medium tabular-nums tracking-[0.16em] text-ink-muted">
                0{activeIndex + 1} / 0{EXPERIENCES.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
