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
          surface: '#2A2A27',
          surface2: '#009E50',
          border: 'rgba(255,255,255,0.1)',
          text: '#FFFFFF',
          secondary: '#A9A9A4',
          muted: '#807F7A',
          accent: '#00FE81',
        },
      },
      fontFamily: {
        sans: ['Titillium Web', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        // Italic display face. It has no digits: render numbers with font-sans.
        display: ['Fastup', 'Titillium Web', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
