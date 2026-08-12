/** @type {import('tailwindcss').Config} */
export default {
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
          50: '#f7f7f7',
          100: '#e9e9e9',
          200: '#d4d4d4',
          400: '#8a8a8a',
          600: '#4a4a4a',
          800: '#2a2a2a',
          900: '#1a1a1a',
        },
        accent: {
          400: '#e2604e',
          500: '#d9382b',
          600: '#c22b20',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
