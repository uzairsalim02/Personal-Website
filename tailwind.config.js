/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F8F5",
        surface: "#FFFFFF",
        ink: "#17212B",
        muted: "#536170",
        line: "#DCE2E3",
        accent: {
          DEFAULT: "#176B69",
          dark: "#10504E",
          soft: "#E7F0EF",
        },
        amber: {
          soft: "#F6EFDF",
          ink: "#7A5312",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1160px",
        prose: "68ch",
      },
    },
  },
  plugins: [],
};
