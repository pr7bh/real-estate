/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: '#FAF7F2', dark: '#F0EBE0', 50: '#FDFCF9' },
        charcoal: { DEFAULT: '#1C1C1E', light: '#2D2D2D', lighter: '#3D3D3D' },
        gold: { DEFAULT: '#B8964E', light: '#D4AF6B', dark: '#9A7A3A', pale: '#F5EDD8' },
        estate: {
          muted: '#8A8A8A',
          border: '#E8E0D0',
          'dark-bg': '#0F0F0F',
          'dark-card': '#1A1919',
          'dark-border': '#2A2A2A',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(28,28,30,0.08), 0 8px 24px rgba(28,28,30,0.06)',
        'card-hover': '0 4px 12px rgba(28,28,30,0.12), 0 16px 40px rgba(28,28,30,0.1)',
        gold: '0 4px 24px rgba(184,150,78,0.3)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards',
        shimmer: 'shimmer 1.5s infinite',
        'scroll-down': 'scrollDown 1.5s ease-in-out infinite',
        'hero-zoom': 'heroZoom 16s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        scrollDown: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '50%': { transform: 'translateY(6px)', opacity: '0.4' },
        },
        heroZoom: {
          '0%':   { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.12)' },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/line-clamp')],
};
