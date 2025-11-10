import type { Config } from "tailwindcss";

export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./app/**/*.{js,vue,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#264E60",
        secondary: "#FFF2B7",
      },
      fontFamily: {
        sans: ["Average Sans", "sans-serif"],
        heading: ["Fraunces", "serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
