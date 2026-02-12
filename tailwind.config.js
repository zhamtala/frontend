/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        green900: "#006400",
        gold: "#FFD700",
        white: "#FFFFFF",
      },
    },
  },
  plugins: [],
};