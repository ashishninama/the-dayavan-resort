import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from './Icons';
import { GALLERY_CATEGORIES, type GalleryCategory, type GalleryPhoto } from '../data/resortData';
import { useReveal } from '../hooks/useReveal';

interface GallerySectionProps {
  photos: GalleryPhoto[];
}

export const GallerySection: React.FC<GallerySectionProps> = ({ photos }) => {
  const { ref, isVisible } = useReveal(0.08);
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const validPhotos = photos.filter((p) => Boolean(p.url));
  const filteredPhotos =
    activeCategory === 'All'
      ? validPhotos
      : validPhotos.filter((photo) => photo.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, filteredPhotos.length]);

  const currentPhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  return (
    <section
      id="gallery"
      className="border-t border-ivory-sand bg-ivory py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 xl:px-12">
        <div
          ref={ref}
          className={`reveal flex flex-col justify-between gap-8 pb-10 lg:flex-row lg:items-end ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-dark">
                Visual Gallery
              </span>
            </div>
            <h2 className="mt-5 font-serif text-[clamp(2.2rem,3.6vw,3.35rem)] font-normal leading-[1.1] text-forest">
              Glimpses of The Dayavan Resort
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.8] text-ink-soft">
            Explore curated photographs across our exteriors, open lawns, event setups,
            interiors, dining, and property spaces.
          </p>
        </div>

        {/* Category Filter Tabs (understated editorial hairline tabs) */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="mb-10 flex flex-wrap gap-x-7 gap-y-3 border-b border-ivory-sand pb-4"
        >
          {(['All', ...GALLERY_CATEGORIES] as const).map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`relative pb-2 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors ${
                  isActive ? 'text-forest' : 'text-ink-muted hover:text-forest'
                }`}
              >
                {cat}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-gold" />
                )}
              </button>
            );
          })}
        </div>

        {/* Balanced Editorial Grid — zero orphan whitespace gaps */}
        {filteredPhotos.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((photo, index) => (
              <figure
                key={photo.id}
                className="group overflow-hidden bg-ivory-warm"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="relative block w-full overflow-hidden text-left"
                  aria-label={`View larger: ${photo.title}`}
                >
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    loading="lazy"
                    className={`aspect-[4/3] w-full object-cover transition-transform duration-[950ms] ease-luxury group-hover:scale-[1.04] ${
                      photo.id === 'gal-wedding-arch' ? 'object-[68%_center]' : 'object-center'
                    }`}
                  />
                  <div className="absolute inset-0 flex flex-col justify-between bg-forest-deep/0 p-4 transition-colors duration-500 group-hover:bg-forest-deep/45">
                    <div className="flex justify-end opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex h-9 w-9 items-center justify-center border border-ivory/60 bg-forest-deep/55 text-ivory">
                        <Expand className="h-4 w-4 stroke-[1.5]" />
                      </span>
                    </div>
                    <div className="translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-light">
                        {photo.category}
                      </span>
                      <p className="mt-1 font-serif text-xl text-ivory">{photo.title}</p>
                    </div>
                  </div>
                </button>
              </figure>
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-sm italic text-ink-muted">
            Photographs for this category are currently being curated.
          </p>
        )}
      </div>

      {/* Lightbox Modal */}
      {currentPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentPhoto.title}
          className="animate-fade-in fixed inset-0 z-[70] flex items-center justify-center bg-forest-deep/95 p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close gallery lightbox"
            className="absolute right-5 top-5 z-10 inline-flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold-light hover:text-gold-light"
          >
            <X className="h-5 w-5 stroke-[1.5]" />
          </button>

          {filteredPhotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                  );
                }}
                aria-label="Previous photograph"
                className="absolute left-4 top-1/2 z-10 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-ivory/25 bg-forest-deep/60 text-ivory transition-colors hover:border-gold-light hover:text-gold-light sm:left-7"
              >
                <ChevronLeft className="h-5 w-5 stroke-[1.5]" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
                }}
                aria-label="Next photograph"
                className="absolute right-4 top-1/2 z-10 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-ivory/25 bg-forest-deep/60 text-ivory transition-colors hover:border-gold-light hover:text-gold-light sm:right-7"
              >
                <ChevronRight className="h-5 w-5 stroke-[1.5]" />
              </button>
            </>
          )}

          <div
            className="flex max-h-[88vh] w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentPhoto.url}
              alt={currentPhoto.alt}
              className="max-h-[75vh] w-auto max-w-full object-contain"
            />
            <div className="mt-5 flex w-full items-baseline justify-between gap-4 border-t border-ivory/15 pt-4 text-ivory">
              <div>
                <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold-light">
                  {currentPhoto.category}
                </span>
                <p className="mt-1 font-serif text-xl sm:text-2xl">{currentPhoto.title}</p>
              </div>
              <span className="shrink-0 text-xs tracking-[0.18em] text-ivory/65">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
