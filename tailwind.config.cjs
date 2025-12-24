/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0D12",
        anthracite: "#1F242B",
        taupe: "#8B7C72",
        sand: "#F3EFEA",
        cloud: "#F7F6F3",
        peri: "#6667AB", // Very Peri
      },
      boxShadow: {
        soft: "0 12px 40px rgba(0,0,0,0.15)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
