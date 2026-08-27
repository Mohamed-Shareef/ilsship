/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eaf1fb',
          100: '#cfe1f5',
          200: '#9fc3eb',
          300: '#63a0dd',
          400: '#357fcb',
          500: '#0b509f',
          600: '#094385',
          700: '#0a3568',
          800: '#0d2a4f',
          900: '#0c2140',
          950: '#081121',
        },
        navy: {
          DEFAULT: '#dd6017',
          50: '#fef2ea',
          100: '#fde0c8',
          200: '#fbc195',
          300: '#f79e5d',
          400: '#f58539',
          500: '#f57521',
          600: '#dd6017',
          700: '#b14c13',
          800: '#85390f',
          900: '#59260a',
          950: '#331605',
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
        sans: ['"Montserrat"', 'system-ui', 'sans-serif'],
        display: ['"Clash Display"', '"Montserrat"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 8px 24px -8px rgb(11 80 159 / 0.45)',
      },
    },
  },
  plugins: [],
}
