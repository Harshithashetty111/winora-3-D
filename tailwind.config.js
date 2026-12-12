/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#050c17',
          900: '#08111f',
          800: '#0b1628',
          700: '#13233e',
        },
        gold: {
          300: '#f8e0ab',
          400: '#f3d289',
          500: '#e6bd6b',
          600: '#c89e4b',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 28px rgba(230, 189, 107, 0.25)',
        'gold-strong': '0 0 36px rgba(230, 189, 107, 0.42)',
        luxury: '0 24px 60px rgba(3, 8, 18, 0.55)',
      },
    },
  },
  plugins: [],
};
