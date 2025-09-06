/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsla(210, 36%, 96%, 1)',
        accent: 'hsla(280, 100%, 70%, 1)',
        primary: 'hsla(195, 100%, 50%, 1)',
        surface: 'hsla(210, 36%, 100%, 1)',
        textPrimary: 'hsla(210, 36%, 15%, 1)',
        textSecondary: 'hsla(210, 36%, 45%, 1)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px', 
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 36%, 15%, 0.1)',
        'modal': '0 16px 48px hsla(210, 36%, 15%, 0.16)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}