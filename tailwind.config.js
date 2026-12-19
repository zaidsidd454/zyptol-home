/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#173D2B',
          dark: '#0F2A1D',
          light: '#23523B',
        },
        sage: {
          DEFAULT: '#A8B99A',
          dark: '#6D8160',
          light: '#D3DEC9',
          muted: '#E8EDE3',
        },
        cream: {
          DEFAULT: '#F6F2E9',
          dark: '#EAE3D4',
          light: '#FBF9F4',
        },
        earth: {
          DEFAULT: '#9A7958',
          dark: '#7A5E42',
          light: '#C5AC91',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'fade-up-delay': 'fadeUp 0.7s ease-out 0.15s forwards',
      },
    },
  },
  plugins: [],
};
