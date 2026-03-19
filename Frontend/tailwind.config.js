/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0D6EFD",
        light: "#F7FAFC",
        border: "#E5E7EB",
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
}