/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#163B27',
          deep: '#0F2A1B',
          muted: '#1F4F35',
        },
        brand: {
          DEFAULT: '#65B33E',
          lime: '#8BC34A',
          tint: '#EBF3E6',
        },
        charcoal: {
          DEFAULT: '#202421',
          muted: '#4A514C',
          subtle: '#6E7570',
        },
        paper: {
          DEFAULT: '#F7F8F4',
          warm: '#EFF2EA',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.025em',
        widestCaps: '0.18em',
      },
    },
  },
  plugins: [],
}
