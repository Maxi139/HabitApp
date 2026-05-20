/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        clay: {
          cream:   '#FFF8F0',
          mint:    '#B5ECD7',
          pink:    '#FFB5C8',
          lilac:   '#C8B5EC',
          ink:     '#3D2C2C',
          muted:   '#F0E8E0',
          surface: '#FFFFFF',
          'dark-bg':      '#1E1917',
          'dark-surface': '#2A2220',
          'dark-muted':   '#2E2624',
          'dark-mint':    '#7DBFA0',
          'dark-pink':    '#C48A9E',
          'dark-lilac':   '#9B88C4',
          'dark-ink':     '#F0E8E2',
        },
      },
      borderRadius: {
        clay:      '20px',
        'clay-lg': '28px',
        'clay-xl': '40px',
      },
      boxShadow: {
        clay:         '0 1px 2px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.08), 0 12px 32px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.80)',
        'clay-hover': '0 2px 4px rgba(0,0,0,0.06), 0 8px 20px rgba(0,0,0,0.12), 0 20px 44px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.85)',
        'clay-press': '0 1px 2px rgba(0,0,0,0.06), 0 2px 6px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.70)',
        'clay-well':  'inset 0 2px 8px rgba(0,0,0,0.10), inset 0 1px 3px rgba(0,0,0,0.06)',
        'clay-float': '0 20px 60px -10px rgba(0,0,0,0.18)',
        'clay-dark':  '0 1px 2px rgba(0,0,0,0.20), 0 4px 12px rgba(0,0,0,0.24), 0 12px 32px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      fontFamily: {
        display: ['"Fredoka One"', 'cursive'],
        body:    ['Nunito', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':       { transform: 'translateY(-10px) rotate(3deg)' },
        },
        'float-reverse': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':       { transform: 'translateY(-8px) rotate(-4deg)' },
        },
        pop: {
          '0%':   { transform: 'scale(1)' },
          '50%':  { transform: 'scale(1.18)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        float:           'float 4s ease-in-out infinite',
        'float-slow':    'float 6s ease-in-out infinite',
        'float-reverse': 'float-reverse 5s ease-in-out infinite',
        pop:             'pop 0.3s ease-out',
      },
    },
  },
  plugins: [],
}
