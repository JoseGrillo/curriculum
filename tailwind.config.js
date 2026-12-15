/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    colors: {
      papel: "#F4EFE6",
      tinta: "#1B1A17",
      ocre: "#D99A00",
      "ocre-oscuro": "#7A5400",
      texto: "#3A362F",
      "texto-suave": "#5A554B",
      linea: "#D8D0C0",
      "linea-oscura": "#4A463E",
      "boton-apagado": "#E4DDCE",
      "boton-borde": "#8A8272",
      "recuadro-oscuro": "#34322C",
    },
    fontFamily: {
      sans: ["var(--font-atkinson)", "Arial", "sans-serif"],
      serif: ["var(--font-fraunces)", "Georgia", "serif"],
      display: ["var(--font-fraunces)", "Georgia", "serif"],
    },
    fontSize: {
      sm: "1.125rem",
      base: "1.375rem",
      lg: "1.5rem",
      xl: "1.625rem",
      "2xl": "2rem",
      "3xl": "2.125rem",
      "4xl": "2.25rem",
      "5xl": "2.75rem",
      "6xl": "4rem",
    },
    extend: {
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
    },
  },
  plugins: [],
};
