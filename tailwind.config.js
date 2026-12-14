/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cosmos: {
          950: '#0d0618',
          900: '#160a2a',
          800: '#241242',
          700: '#371b63',
        },
        blossom: {
          100: '#fdf2f8',
          200: '#fce7f3',
          300: '#fbcfe8',
          400: '#f472b6',
          500: '#ec4899',
        },
        lavender: {
          200: '#ede9fe',
          300: '#ddd6fe',
          400: '#c4b5fd',
          500: '#a78bfa',
        },
        warmwhite: '#fff9fb',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        glow: '0 0 35px rgba(244, 114, 182, 0.35)',
        'glow-purple': '0 0 45px rgba(167, 139, 250, 0.3)',
        polaroid: '0 18px 40px -12px rgba(7, 3, 18, 0.65)',
      },
    },
  },
  plugins: [],
};
