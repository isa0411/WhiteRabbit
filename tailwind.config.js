/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#121212', 900: '#0E0E0E', 800: '#121212', 700: '#181818', 600: '#1E1E1E' },
        card: { DEFAULT: '#242424', light: '#2C2C2C', dark: '#1F1F1F', soft: '#282828' },
        gold: {
          DEFAULT: '#C8A97E',
          bright: '#D4AF37',
          champagne: '#E8D5B5',
          dim: '#9C8160',
          deep: '#7A6244',
        },
        cream: '#F5F1EA',
        muted: '#A8A29A',
        faint: '#7D7872',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['Manrope', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        card: '0 18px 50px -22px rgba(0,0,0,0.75)',
        gold: '0 12px 34px -14px rgba(200,169,126,0.55)',
        lift: '0 24px 60px -24px rgba(0,0,0,0.9)',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        rise: { '0%': { opacity: 0, transform: 'translateY(14px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        toastIn: { '0%': { opacity: 0, transform: 'translateY(12px) scale(0.97)' }, '100%': { opacity: 1, transform: 'translateY(0) scale(1)' } },
        pop: { '0%': { transform: 'scale(0.92)' }, '60%': { transform: 'scale(1.04)' }, '100%': { transform: 'scale(1)' } },
      },
      animation: {
        fadeIn: 'fadeIn 0.25s ease-out both',
        rise: 'rise 0.45s cubic-bezier(0.22,1,0.36,1) both',
        toastIn: 'toastIn 0.28s cubic-bezier(0.22,1,0.36,1) both',
        pop: 'pop 0.28s ease-out both',
      },
    },
  },
  plugins: [],
};
