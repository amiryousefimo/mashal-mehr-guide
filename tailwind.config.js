/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'oil-yellow': '#FFC72C',
        'oil-yellow-deep': '#F2A900',
        'oil-amber': '#E08E00',
        'oil-cream': '#FFF8E1',
        'oil-black': '#111111',
        ink: '#2B2B2B',
        muted: '#6B6B6B',
        card: '#FFFFFF',
        ok: '#1E9E5A',
        warn: '#F59E0B',
        err: '#D93025',
        info: '#0B5CAD',
      },
      fontFamily: {
        sans: ['Vazirmatn', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        soft: '0 8px 24px -12px rgba(17,17,17,.18)',
        lift: '0 18px 40px -20px rgba(17,17,17,.28)',
      },
      backgroundImage: {
        'oil-gradient': 'linear-gradient(135deg,#FFC72C 0%,#F2A900 100%)',
      },
    },
  },
  plugins: [],
};
