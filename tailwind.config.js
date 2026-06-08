/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  // purge: ["./src/**/*.{js,ts,jsx,tsx,}"],
  theme: {
    extend: {
      colors: {
        body: "#050505",
        "selected-text": "#A3A3FF",
        theme: "#5c318c",
        secondary: "#9191A4",
        badge: "#3f3f51",
        inputBorder: "#565666",
        input: "#2a2a33",
      },
    },
    fontFamily: {
      poppins: ['Poppins', 'sans-serif'],
      lora: ['Lora', 'sans-serif'],
    },
    plugins: [],
  }
}
