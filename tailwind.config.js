/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FA6698',
        primaryDark: '#BF326F',
        primaryLight: '#FFEEF4',
        secondary: '#FF7BA3',
        accent: '#FF9BC0',
        dark: '#2C2C2C',
        light: '#F8F9FA',
      },
      boxShadow: {
        card: '0 10px 20px rgba(0, 0, 0, 0.08)',
        cardHover: '0 15px 30px rgba(0, 0, 0, 0.12)',
        nav: '0 -2px 10px rgba(0, 0, 0, 0.05)',
        modal: '0 20px 40px rgba(0, 0, 0, 0.15)',
        button: '0 4px 12px rgba(250, 102, 152, 0.3)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.3s ease-out',
        fadeInUp: 'fadeInUp 0.4s ease-out',
        slideInRight: 'slideInRight 0.3s ease-out',
        slideInUp: 'slideInUp 0.3s ease-out',
        scaleIn: 'scaleIn 0.25s ease-out',
        shimmer: 'shimmer 1.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
