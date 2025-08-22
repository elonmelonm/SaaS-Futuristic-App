/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Optionnel: mappe tes couleurs Figma ici (exemples)
        primary: "#1E40AF",
        secondary: "#F59E0B",
        neutral: {
          50: "#FAFAFA",
          900: "#111827",
        },
      },
      fontFamily: {
        // Ex: ["Inter", "system-ui", ...]
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
}
