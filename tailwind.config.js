/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        romantic: {
          bg: "#120312",
          surface: "#1e0b1f",
          primary: "#ff4d8d",
          secondary: "#ff85a2",
          accent: "#ffd6e7",
          text: "#fff5f8",
          muted: "#f9c8d8",
        },
      },
      boxShadow: {
        glow: "0 0 30px rgba(244, 114, 182, 0.45)",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
}

