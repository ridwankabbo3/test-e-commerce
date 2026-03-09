/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          primary: '#2d8a47',
          dark: '#1a5c2a',
          light: '#68c985',
        },
        yellow: {
          primary: '#f5a623',
          bright: '#ffc944',
          deep: '#c9870a',
          pale: '#fff8e8',
        },
        red: {
          primary: '#e0293a',
          bright: '#ff4757',
          dark: '#991b27',
          pale: '#ffe8ea',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      keyframes: {
        slideInRight: { from: { transform: 'translateX(100%)', opacity: '0' }, to: { transform: 'translateX(0)', opacity: '1' } },
        slideInLeft: { from: { transform: 'translateX(-100%)', opacity: '0' }, to: { transform: 'translateX(0)', opacity: '1' } },
        slideInUp: { from: { transform: 'translateY(20px)', opacity: '0' }, to: { transform: 'translateY(0)', opacity: '1' } },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        pulse2: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        shimmer: { from: { backgroundPosition: '-200px 0' }, to: { backgroundPosition: 'calc(200px + 100%) 0' } },
      },
      animation: {
        'slide-in-right': 'slideInRight 0.35s cubic-bezier(0.25,0.46,0.45,0.94)',
        'slide-in-left': 'slideInLeft 0.35s cubic-bezier(0.25,0.46,0.45,0.94)',
        'slide-in-up': 'slideInUp 0.3s ease',
        'fade-in': 'fadeIn 0.25s ease',
        'float': 'pulse2 3s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      boxShadow: {
        green: '0 6px 20px rgba(45,138,71,0.30)',
        yellow: '0 6px 20px rgba(245,166,35,0.35)',
        red: '0 6px 20px rgba(224,41,58,0.30)',
        card: '0 4px 16px rgba(0,0,0,0.08)',
        'card-hover': '0 12px 36px rgba(0,0,0,0.14)',
      },
    },
  },
  plugins: [],
}
