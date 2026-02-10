const plugin = require('tailwindcss/plugin')

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {},
  },
  plugins: [
    plugin(function({ addUtilities }) {
      addUtilities({
        '.word-spacing-wide': {
          wordSpacing: '0.5em',
        },
        '.word-spacing-wider': {
          wordSpacing: '1em',
        },
      })
    })
  ],
}