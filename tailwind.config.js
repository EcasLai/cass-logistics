/** @type {import('tailwindcss').Config} */
// Used when switching from CDN to Tailwind CLI build
// Run: npx tailwindcss -i ./assets/css/main.css -o ./assets/css/output.css --watch
module.exports = {
  content: [
    './index.html',
    './assets/js/**/*.js',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        brand: {
          orange: '#F97316',
          'orange-dark': '#EA580C',
          'orange-light': '#FED7AA',
          'orange-faint': '#FFF7ED',
        },
      },
    },
  },
  plugins: [],
}
