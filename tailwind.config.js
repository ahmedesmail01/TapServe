/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0F766E", // Deep Teal
          light: "#149B90",
          dark: "#0B5852",
        },
        accent: {
          DEFAULT: "#F59E0B", // Amber
          light: "#FBBF24",
          dark: "#D97706",
        },
        neutral: {
          light: "#F3F4F6",
          dark: "#1F2937",
        }
      },
      borderRadius: {
        "2xl": "1rem",
      },
      fontFamily: {
        inter: ["Inter"],
      },
    },
  },
  plugins: [],
}
