/** @type {import('tailwindcss').Config} */
module.exports = {
  // Indique à Tailwind quels fichiers scanner pour les classes CSS
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  // Active le mode sombre basé sur une classe CSS
  darkMode: 'class',
  theme: {
    extend: {
      // === PALETTE DE COULEURS ROFI ===
      colors: {
        rofi: {
          rouge:     '#A01515', // Rouge principal de la marque
          'rouge-f': '#7A0E0E', // Rouge foncé (hover, accents)
          'rouge-c': '#C41E1E', // Rouge clair (boutons survol)
          creme:     '#FAF7F2', // Fond crème principal
          'creme-f': '#F0EBE3', // Crème foncé (sections alternées)
          noir:      '#0A0A0A', // Noir profond (footer, admin)
          'gris-f':  '#2C2C2C', // Gris foncé (textes titres)
          'gris-m':  '#6B6B6B', // Gris moyen (textes secondaires)
          'gris-c':  '#D4CFC8', // Gris clair (bordures)
          or:        '#C9A84C', // Or accent (badges premium)
        },
      },
      // === TYPOGRAPHIE ===
      fontFamily: {
        // Police principale (élégante, moderne)
        sans:    ['var(--font-inter)',    'system-ui', 'sans-serif'],
        // Police d'affichage (titres, marque)
        display: ['var(--font-playfair)', 'Georgia',   'serif'],
      },
      // === ANIMATIONS PERSONNALISÉES ===
      animation: {
        'fade-in':    'fadeIn 0.5s ease-in-out',
        'slide-up':   'slideUp 0.6s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn:  { '0%': { opacity: '0' },              '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
