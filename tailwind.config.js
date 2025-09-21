/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 34%, 4%)',
        accent: 'hsl(13, 99%, 50%)',
        primary: 'hsl(214, 85%, 55%)',
        surface: 'hsl(210, 20%, 8%)',
        'surface-light': 'hsl(210, 20%, 12%)',
        'text-primary': 'hsl(210, 10%, 95%)',
        'text-secondary': 'hsl(210, 10%, 70%)',
        purple: 'hsl(270, 70%, 60%)',
        success: 'hsl(142, 76%, 36%)',
        warning: 'hsl(38, 92%, 50%)',
        danger: 'hsl(0, 84%, 60%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '12px',
        'sm': '6px',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 10%, 10%, 0.3)',
      },
    },
  },
  plugins: [],
}