/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        birthday: {
          black: "#050505",
          velvet: "#120606",
          gold: "#f6c85f",
          goldSoft: "#ffe8a8",
          crimson: "#b31020",
        },
      },
      boxShadow: {
        golden: "0 0 24px rgba(246, 200, 95, 0.42), 0 18px 42px rgba(0, 0, 0, 0.34)",
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
};
