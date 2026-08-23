/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          50: '#f6f5f3',
          100: '#e8e5e0',
          200: '#d1ccc3',
          300: '#b0a89c',
          400: '#8a8174',
          500: '#6e6557',
          600: '#574f44',
          700: '#443d34',
          800: '#2e2922',
          900: '#1a1713',
          950: '#0f0d0a',
        },
        cream: {
          50: '#fdfcfa',
          100: '#f9f6f0',
          200: '#f2ece1',
          300: '#e9dfce',
          400: '#dccab0',
          500: '#cbb091',
        },
        gold: {
          50: '#fbf8f0',
          100: '#f5ecd6',
          200: '#ead7ad',
          300: '#ddbd7d',
          400: '#d4a458',
          500: '#c68f3e',
          600: '#a87233',
          700: '#85572c',
          800: '#6c4729',
          900: '#5a3c25',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-down': {
          '0%': { opacity: '0', transform: 'translateY(-12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', opacity: '0.7' },
          '70%': { transform: 'scale(1.3)', opacity: '0' },
          '100%': { transform: 'scale(1.3)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out forwards',
        'fade-in': 'fade-in 0.6s ease-out forwards',
        'scale-in': 'scale-in 0.5s ease-out forwards',
        'slide-down': 'slide-down 0.3s ease-out forwards',
        'slide-in-right': 'slide-in-right 0.3s ease-out forwards',
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.215,0.61,0.355,1) infinite',
      },
    },
  },
  plugins: [],
};
