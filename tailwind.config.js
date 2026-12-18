/** Fluid font size: minPx at a 360px viewport, maxPx at 1440px, linear in between. */
const fluid = (minPx, maxPx) => {
  const slope = (maxPx - minPx) / (1440 - 360)
  const base = minPx - slope * 360
  return `clamp(${minPx / 16}rem, ${(base / 16).toFixed(4)}rem + ${(slope * 100).toFixed(4)}vw, ${maxPx / 16}rem)`
}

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
        sans: ['"Inter Variable"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif', '"Apple Color Emoji"', '"Segoe UI Emoji"', '"Segoe UI Symbol"', '"Noto Color Emoji"'],
        display: ['"Inter Variable"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif', '"Apple Color Emoji"', '"Segoe UI Emoji"', '"Segoe UI Symbol"', '"Noto Color Emoji"'],
        serif: ['"Inter Variable"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif', '"Apple Color Emoji"', '"Segoe UI Emoji"', '"Segoe UI Symbol"', '"Noto Color Emoji"'],
        reading: ['"Inter Variable"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif', '"Apple Color Emoji"', '"Segoe UI Emoji"', '"Segoe UI Symbol"', '"Noto Color Emoji"'],
      },
      // Fluid scale: each size grows smoothly from its phone value (360px wide) to its desktop value (1440px wide), so
      // text looks the same on any screen instead of jumping at breakpoints. Values are rem, so browser text settings still apply.
      fontSize: {
        xs: ['var(--fs-xs)', { lineHeight: '1.5' }],
        sm: ['var(--fs-sm)', { lineHeight: '1.6' }],
        base: ['var(--fs-base)', { lineHeight: '1.65' }],
        lg: ['var(--fs-lg)', { lineHeight: '1.6' }],
        xl: ['var(--fs-xl)', { lineHeight: '1.5' }],
        '2xl': ['var(--fs-2xl)', { lineHeight: '1.4' }],
        '3xl': ['var(--fs-3xl)', { lineHeight: '1.3' }],
        '4xl': ['var(--fs-4xl)', { lineHeight: '1.2' }],
        '5xl': ['var(--fs-5xl)', { lineHeight: '1.1' }],
        '6xl': ['var(--fs-6xl)', { lineHeight: '1.1' }],
      },
      boxShadow: {
        glow: '0 8px 24px -8px rgb(11 80 159 / 0.45)',
      },
    },
  },
  plugins: [],
}
