/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'sierra-dark': '#4a5544',
        'sierra': '#656B5B',
        'sierra-light': '#7d8475',
        'tierra': '#8B6F47',
        'tierra-light': '#A68A5F',
        'naranja': '#D97642',
        'naranja-light': '#E89563',
        // Paleta "Vista Montaña" premium rústico
        'deep-forest': '#26352C',
        'earth-gold': '#C49A62',
        'warm-beige': '#F5F1E8',
        'pure-white': '#FFFFFF',
        'on-surface': '#1c1c16',
        'on-surface-variant': '#434844',
        'outline-variant': '#c3c8c2',
        'surface-variant': '#e6e2d9',
        'surface-container': '#f1eee5',
        'surface-container-low': '#f7f3ea',
        'surface-container-high': '#ece8df',
        'error': '#ba1a1a',
        'error-container': '#ffdad6',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}