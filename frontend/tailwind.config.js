/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Trek The Himalayas Theme - Light with Green Accent
        primary: {
          DEFAULT: '#16A34A',
          light: '#22C55E',
          dark: '#15803D',
        },
        // Background colors
        light: {
          DEFAULT: '#FFFFFF',
          secondary: '#F5F5F5',
          muted: '#EEEEEE',
          gray: '#FAFAFA',
        },
        // Dark text colors for light backgrounds
        dark: {
          DEFAULT: '#212121',
          secondary: '#424242',
          muted: '#757575',
        },
        // Accent colors
        accent: {
          red: '#E53935',
          orange: '#FF5722',
          blue: '#1976D2',
          green: '#16A34A',
        },
        // Legacy support for existing components
        forest: {
          DEFAULT: '#16A34A',
          light: '#22C55E',
          lighter: '#BBF7D0',
        },
        aurora: {
          cyan: '#16A34A',
          'cyan-light': '#22C55E',
          violet: '#16A34A',
          'violet-light': '#22C55E',
          pink: '#16A34A',
          amber: '#15803D',
          'amber-light': '#166534',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 8px rgba(0,0,0,0.08)',
        'card-hover': '0 8px 24px rgba(0,0,0,0.12)',
        'nav': '0 2px 4px rgba(0,0,0,0.04)',
        'button': '0 2px 4px rgba(22,163,74,0.2)',
        'button-hover': '0 4px 12px rgba(22,163,74,0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-in-left': 'slideInLeft 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
