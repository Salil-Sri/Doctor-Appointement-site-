/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#5f6FFF#5f6FFF",
        secondary: "#9333EA",
      },
      spacing: {
        0.5: "0.125rem",
      },
    },
  },
  plugins: [],
};
