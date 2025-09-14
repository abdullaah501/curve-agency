/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blueMain: "#2e959e",
        darkMainBlue: "#095b97",
        darkGreen: "#025b5c",
        darkBg: "#313131",
        darkerGreen: "#07353d",
        lightYellow: "#B7F3F9",
      },
    },
  },
  plugins: ["prettier-plugin-tailwindcss"],
};
