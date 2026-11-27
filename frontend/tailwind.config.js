/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#080812',
        navy: '#11111F',
        surface: '#16162A',
        'surface-light': '#1E1E38',
        'neon-purple': '#9B5CFF',
        'electric-blue': '#38D9FF',
        'muted-text': '#A4ACC4',
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'neon-purple': '0 0 24px rgba(155, 92, 255, 0.45)',
        'neon-blue': '0 0 24px rgba(56, 217, 255, 0.45)',
        'neon-dual': '0 0 30px rgba(155, 92, 255, 0.35), 0 0 18px rgba(56, 217, 255, 0.25)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        'grid-pan': 'gridPan 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gridPan: {
          '0%': { backgroundPosition: '0px 0px' },
          '100%': { backgroundPosition: '60px 60px' },
        },
      },
    },
  },
  plugins: [],
};
