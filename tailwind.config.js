/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
      },
      colors: {
        // `amber` is the site accent. It follows the page's `data-area`
        // (see styles/globals.css).
        amber: {
          500: 'rgb(var(--accent-rgb) / <alpha-value>)',
          400: 'rgb(var(--accent-rgb) / <alpha-value>)',
        },
      },
    },
  },
  plugins: [],
};
