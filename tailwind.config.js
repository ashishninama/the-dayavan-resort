import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    path.resolve(__dirname, 'index.html'),
    path.resolve(__dirname, 'src/**/*.{js,ts,jsx,tsx}'),
  ],
  theme: {
    extend: {
      colors: {
        // Serene Heritage Peacock-Sapphire & Travertine Luxury Palette
        // Inspired by modern Indian boutique sanctuaries (bright, airy, timeless)
        forest: {
          DEFAULT: '#14333C', // Deep peacock sapphire
          deep: '#0C2229', // Midnight teal ink
          soft: '#1E4651', // Polished slate teal hover
          muted: '#2C5C69',
        },
        gold: {
          DEFAULT: '#C28F4E', // Burnished saffron brass
          light: '#E3C38E', // Warm sunlit champagne
          pale: '#F3E7D2', // Soft sand cream
          dark: '#8F642B', // Antique bronze
        },
        ivory: {
          DEFAULT: '#FBF8F3', // Warm travertine white
          warm: '#F2ECE2', // Soft sunlit linen
          sand: '#E4DACB', // Architectural stone hairline
        },
        ink: {
          DEFAULT: '#182023', // Crisp obsidian slate
          soft: '#4D585C', // Calm editorial body grey
          muted: '#737E82', // Subtle caption tone
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.16em',
        widebrand: '0.26em',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
