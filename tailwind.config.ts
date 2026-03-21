import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#fcfaf7',
        foreground: '#2f3134',
        border: '#e7e0d6',
        muted: '#f3efe8',
        brand: {
          lavender: '#cfc4df',
          sage: '#cdd8c7',
          denim: '#a8bdd5',
          blush: '#e8b6ae',
          cream: '#f5efe7',
          charcoal: '#2f3134'
        }
      },
      boxShadow: {
        soft: '0 12px 40px rgba(47, 49, 52, 0.08)'
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Avenir Next"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
