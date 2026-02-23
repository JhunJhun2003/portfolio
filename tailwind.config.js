/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Syne', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eef6ff',
          100: '#d9eaff',
          200: '#bcdcff',
          300: '#8ec7ff',
          400: '#59a8ff',
          500: '#3385ff',
          600: '#1a64f5',
          700: '#144fe1',
          800: '#1740b6',
          900: '#193a8f',
          950: '#142557',
        },
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgb(0 0 0 / 0.2), 0 2px 4px -2px rgb(0 0 0 / 0.15)',
        'card-hover': '0 20px 25px -5px rgb(0 0 0 / 0.3), 0 8px 10px -6px rgb(0 0 0 / 0.2)',
        'photo': '0 25px 50px -12px rgb(26 100 245 / 0.4), 0 0 0 1px rgb(59 130 246 / 0.3)',
      },
    },
  },
  plugins: [],
}
