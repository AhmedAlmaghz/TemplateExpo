/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: This setup is compatible with NativeWind v5 + Tailwind v4 CSS-first approach
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          light: "#3b82f6",
          dark: "#1e40af",
        },
        background: {
          light: "#ffffff",
          dark: "#0f172a",
        },
      },
    },
  },
  plugins: [],
};
