/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F8EFE8',
        nude: '#F5E8DF',
        rose: '#C78C8A',
        'rose-soft': '#E3B9B4',
        plum: '#6A3C57',
        'plum-deep': '#4A2A3D',
        gold: '#C9A36A',
        'gold-light': '#E4CBA0',
        ink: '#3A2D31',
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'serif'],
        playfair: ['"Playfair Display"', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        vibes: ['"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        luxury: '0 20px 60px -15px rgba(106, 60, 87, 0.25)',
        'luxury-lg': '0 30px 80px -20px rgba(106, 60, 87, 0.35)',
        glow: '0 0 40px rgba(199, 140, 138, 0.35)',
        soft: '0 10px 40px -12px rgba(58, 45, 49, 0.18)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(120deg, #C9A36A 0%, #E4CBA0 40%, #C78C8A 100%)',
        'rose-gradient': 'linear-gradient(135deg, #E3B9B4 0%, #C78C8A 50%, #6A3C57 100%)',
        'cream-glow': 'radial-gradient(circle at 50% 0%, #FFFFFF 0%, #F8EFE8 45%, #F5E8DF 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        shimmer: 'shimmer 6s ease infinite',
        sparkle: 'sparkle 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
