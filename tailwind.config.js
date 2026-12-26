/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF6F0',
        parchment: '#F3ECE0',
        linen: '#EAE0D0',
        sand: '#DDD0BC',
        blush: {
          soft: '#EBD9D2',
          muted: '#D7B9AE',
          deep: '#B99284',
        },
        sepia: {
          light: '#B3A08C',
          DEFAULT: '#8C745D',
          dark: '#5E4B3B',
          ink: '#3C2F25',
        },
        gold: {
          antique: '#B89763',
          glow: '#D4B47C',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"EB Garamond"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        hand: ['"Caveat"', 'cursive'],
        script: ['"La Belle Aurore"', '"Caveat"', 'cursive'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        polaroid:
          '0 12px 28px -8px rgba(60, 47, 37, 0.22), 0 4px 10px -2px rgba(60, 47, 37, 0.12)',
        'polaroid-hover':
          '0 22px 44px -12px rgba(60, 47, 37, 0.28), 0 8px 18px -4px rgba(60, 47, 37, 0.16)',
        letter:
          '0 24px 60px -16px rgba(38, 28, 20, 0.36), 0 4px 16px -4px rgba(38, 28, 20, 0.18)',
        seal: '0 4px 12px rgba(130, 82, 68, 0.3), inset 0 1px 2px rgba(255, 244, 238, 0.35)',
      },
    },
  },
  plugins: [],
};
