/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fdeeec',
          100: '#fad9d4',
          200: '#f3b3a8',
          300: '#ea8577',
          400: '#e2604e',
          500: '#d9382b',
          600: '#c22b20',
          700: '#9c2119',
          800: '#761a14',
          900: '#4f130f',
          950: '#2e0a08',
        },
        ink: {
          50: '#f5f7fa',
          100: '#e7ebf1',
          200: '#cbd3de',
          400: '#7c8798',
          600: '#48515f',
          800: '#212b3a',
          900: '#0f1b2e',
          950: '#081121',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 8px 24px -8px rgb(194 43 32 / 0.45)',
      },
    },
  },
  plugins: [],
}
