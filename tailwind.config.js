/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#050505',
          900: '#080808',
          850: '#0D0D0D',
          800: '#111111',
          700: '#151515',
          600: '#1E1E1E',
          500: '#2A2A2A',
        },
        gold: {
          light: '#F5D77A',
          DEFAULT: '#D4AF37',
          dark: '#AA820A',
          muted: 'rgba(212, 175, 55, 0.15)',
        },
        trading: {
          green: '#16C784',
          'green-bg': 'rgba(22, 199, 132, 0.12)',
          red: '#EA3943',
          'red-bg': 'rgba(234, 57, 67, 0.12)',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"Manrope"', 'monospace', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F5D77A 0%, #D4AF37 50%, #996515 100%)',
        'gold-gradient-subtle': 'linear-gradient(135deg, rgba(245, 215, 122, 0.1) 0%, rgba(212, 175, 55, 0.05) 100%)',
        'dark-gradient': 'linear-gradient(180deg, #080808 0%, #111111 100%)',
        'radial-gold': 'radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.12) 0%, transparent 70%)',
        'radial-gold-glow': 'radial-gradient(circle, rgba(212, 175, 55, 0.25) 0%, transparent 60%)',
      },
      boxShadow: {
        'gold-sm': '0 0 15px rgba(212, 175, 55, 0.15)',
        'gold-md': '0 0 25px rgba(212, 175, 55, 0.25)',
        'gold-lg': '0 0 50px rgba(212, 175, 55, 0.35)',
        'inner-gold': 'inset 0 1px 1px 0 rgba(245, 215, 122, 0.25)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'ticker': 'ticker 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
