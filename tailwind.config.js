/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        script: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      colors: {
        ink: '#050810',
        panel: '#15171f',
        line: '#31343d',
        samarix: '#ff7424',
      },
      boxShadow: {
        nav: '0 18px 45px rgba(0, 0, 0, 0.36)',
        glow: '0 0 42px rgba(255, 116, 36, 0.32)',
      },
    },
  },
  plugins: [],
};
