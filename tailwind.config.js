/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'mystery-bg': '#090b12',
        'mystery-navy': '#101524',
        'mystery-card': '#141926',
        'mystery-elevated': '#1b2234',
        'charcoal-wood': '#1f1a17',
        'muted-brown': '#3b2c22',
        'antique-gold': '#d4a853',
        'antique-gold-light': '#f1d38a',
        'antique-gold-dark': '#9c742b',
        parchment: '#ede4d3',
        'parchment-muted': '#a89f91',
        crimson: '#9e2a2b',
        emerald: '#2d6a4f',
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 24px rgba(212, 168, 83, 0.22)',
        'gold-sm': '0 0 12px rgba(212, 168, 83, 0.18)',
        'noir': '0 16px 40px rgba(0, 0, 0, 0.65)',
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2.4s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGold: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
      },
    },
  },
  plugins: [],
};
