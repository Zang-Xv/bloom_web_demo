/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bloom-bg': '#f4f1ec',
        'bloom-white': '#ffffff',
        'bloom-black': '#000000',
        'bloom-gray': '#cdcdcd',
      },
      fontFamily: {
        'praise': ['Praise', 'cursive', 'serif'],
        'inria': ['Inria Serif', 'Georgia', 'serif'],
        'pingfang': ['PingFang HK', 'PingFang SC', '-apple-system', 'sans-serif'],
        'sf-pro': ['SF Pro', 'SF Pro Display', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      borderRadius: {
        'page': '60px',
        'button': '90px',
        'card': '30px',
      },
      spacing: {
        '440': '440px',
        '956': '956px',
      },
    },
  },
  plugins: [],
}
