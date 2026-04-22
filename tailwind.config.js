/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FBF7EC',
          100: '#F5ECD7',
          200: '#E8D5A8',
          300: '#DBBF79',
          400: '#C9A84C',
          500: '#B8933A',
          600: '#96762E',
          700: '#735A23',
          800: '#503E18',
          900: '#2D220D',
        },
        noir: {
          50: '#2A2A2A',
          100: '#1F1F1F',
          200: '#181818',
          300: '#141414',
          400: '#111111',
          500: '#0D0D0D',
          600: '#0A0A0A',
          700: '#070707',
          800: '#050505',
          900: '#020202',
        },
        cream: {
          50: '#FFFDF8',
          100: '#FDF9F0',
          200: '#F5ECD7',
          300: '#EDE0C0',
          400: '#E0CFA3',
        },
      },
      fontFamily: {
        amiri: ['Amiri', 'serif'],
        cormorant: ['Cormorant Garamond', 'serif'],
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'fade-up': 'fadeUp 1s ease-out forwards',
        'fade-in': 'fadeIn 1.5s ease-out forwards',
        'grain': 'grain 8s steps(10) infinite',
        'pulse-gold': 'pulseGold 4s ease-in-out infinite',
        'slide-rtl': 'slideRtl 1s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-5%, -10%)' },
          '20%': { transform: 'translate(-15%, 5%)' },
          '30%': { transform: 'translate(7%, -25%)' },
          '40%': { transform: 'translate(-5%, 25%)' },
          '50%': { transform: 'translate(-15%, 10%)' },
          '60%': { transform: 'translate(15%, 0%)' },
          '70%': { transform: 'translate(0%, 15%)' },
          '80%': { transform: 'translate(3%, 35%)' },
          '90%': { transform: 'translate(-10%, 10%)' },
        },
        pulseGold: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        slideRtl: {
          '0%': { opacity: '0', transform: 'translateX(60px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
