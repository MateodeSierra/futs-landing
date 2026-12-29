import type { Config } from 'tailwindcss';

// Mirrors futs-app/tailwind.config.js `app.*` tokens exactly, so the landing
// matches what a user sees the instant they open the real app.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        app: {
          bg: '#1D1D1B',
          banner: '#161614',
          surface: '#2A2A27',
          surface2: '#009E50',
          border: 'rgba(255,255,255,0.1)',
          text: '#FFFFFF',
          secondary: '#A9A9A4',
          body: '#C4C4BF',
          muted: '#807F7A',
          accent: '#00FE81',
        },
      },
      fontFamily: {
        sans: ['Barlow', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        // futs-app's NUMERIC / TITLE face (BarlowCondensed). `display` headings add `italic`.
        display: ['"Barlow Condensed"', 'Barlow', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
