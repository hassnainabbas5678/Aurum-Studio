/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "Apple Color Emoji",
          "Segoe UI Emoji",
        ],
      },
      letterSpacing: {
        tighter2: "-0.04em",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.14)",
        lift: "0 18px 45px rgba(0,0,0,0.22)",
      },
      borderRadius: {
        "2xl": "1.25rem",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
