/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E85D26',
          dark: '#C04A1B',
          light: '#F07A4A',
        },
        accent: '#F5A623',
        dark: '#1A1A1A',
        surface: '#F9F4EF',
        text: '#2D2D2D',
        muted: '#6B6B6B',
        success: '#2E7D32',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        accent: ['"Oswald"', 'sans-serif'],
      },
      borderRadius: {
        card: '4px',
        btn: '2px',
      },
      boxShadow: {
        card: '0 4px 20px rgba(0,0,0,0.08)',
        'card-hover': '0 12px 40px rgba(232, 93, 38, 0.15)',
        btn: '0 4px 14px rgba(232, 93, 38, 0.3)',
      },
    },
  },
  plugins: [],
}
