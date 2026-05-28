import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Quiet luxury palette
        canvas: '#FAF8F5', // warm white
        cream: '#F4EEE6',
        sand: '#E8E0D5', // sand beige
        taupe: {
          DEFAULT: '#A89B89',
          soft: '#C4B8A8',
          deep: '#8A7E6D',
        },
        stone: '#9A8F7E', // muted stone accent
        gold: '#B0986A', // matte gold accent
        ink: {
          DEFAULT: '#2B2724', // primary text
          soft: '#5C544C',
          mute: '#8E867C',
        },
        hairline: '#E3DBCF',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.18em',
        wide: '0.08em',
        wider: '0.12em',
      },
      maxWidth: {
        shell: '1440px',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        700: '700ms',
        900: '900ms',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22,1,0.36,1) both',
        'fade-in': 'fade-in 1.2s ease both',
      },
    },
  },
  plugins: [],
};

export default config;
