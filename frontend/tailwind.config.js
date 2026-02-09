/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Trek The Himalayas Theme - Light with Red Accent
        primary: {
          DEFAULT: '#E53935',
          light: '#EF5350',
          dark: '#C62828',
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
          green: '#43A047',
        },
        // Legacy support for existing components
        forest: {
          DEFAULT: '#E53935',
          light: '#EF5350',
          lighter: '#FFCDD2',
        },
        aurora: {
          cyan: '#E53935',
          'cyan-light': '#EF5350',
          violet: '#E53935',
          'violet-light': '#EF5350',
          pink: '#E53935',
          amber: '#FF5722',
          'amber-light': '#FF7043',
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
        'button': '0 2px 4px rgba(229,57,53,0.2)',
        'button-hover': '0 4px 12px rgba(229,57,53,0.3)',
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
