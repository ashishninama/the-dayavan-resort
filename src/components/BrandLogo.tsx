import React from 'react';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Refined geometric monogram crest for The Dayavan Resort.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ tone = 'dark', compact = false }) => {
  const isLight = tone === 'light';
  const primaryText = isLight ? 'text-ivory' : 'text-forest';
  const secondaryText = isLight ? 'text-gold-light' : 'text-gold-dark';
  const strokeColor = isLight ? '#E3C38E' : '#8F642B';

  return (
    <a
      href="#home"
      aria-label="The Dayavan Resort — Home"
      className="group inline-flex shrink-0 items-center gap-3 whitespace-nowrap select-none"
    >
      <svg
        width={compact ? 30 : 34}
        height={compact ? 32 : 36}
        viewBox="0 0 40 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-500 ease-luxury group-hover:scale-105"
        aria-hidden="true"
      >
        <path
          d="M20 2.5C27 7.5 34.5 13 34.5 22.5C34.5 32.5 28 38.5 20 41.5C12 38.5 5.5 32.5 5.5 22.5C5.5 13 13 7.5 20 2.5Z"
          stroke={strokeColor}
          strokeWidth="1.25"
        />
        <path
          d="M20 6.8C25.4 10.6 30.6 15 30.6 22.5C30.6 29.8 25.9 34.8 20 37.4C14.1 34.8 9.4 29.8 9.4 22.5C9.4 15 14.6 10.6 20 6.8Z"
          stroke={strokeColor}
          strokeWidth="0.7"
          strokeOpacity="0.6"
        />
        <path
          d="M16 15V29M16 15H20.2C24.2 15 26.8 17.9 26.8 22C26.8 26.1 24.2 29 20.2 29H16"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="11.2" r="1.2" fill={strokeColor} />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-serif font-semibold uppercase tracking-[0.18em] ${
            compact ? 'text-[16px] md:text-[17px]' : 'text-[18px] md:text-[19px]'
          } ${primaryText}`}
        >
          The Dayavan
        </span>
        <span
          className={`mt-1 whitespace-nowrap text-[8px] font-medium uppercase tracking-[0.34em] ${secondaryText}`}
        >
          Resort · Ahmedabad
        </span>
      </div>
    </a>
  );
};
