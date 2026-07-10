/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050816",
        surface: "#0F172A",
        primary: "#2563EB",
        accent: "#38BDF8",
        success: "#10B981",
        warning: "#F59E0B",
        grayCustom: {
          300: "#D1D5DB"
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
      borderRadius: {
        'luxury-sm': '24px',
        'luxury-md': '32px',
        'luxury-lg': '48px',
      }
    },
  },
  plugins: [],
}