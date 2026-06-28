/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        mist: "#FAF7FF",
        lavender: "#F3E8FF",
        violet: "#8A2BE2",
        amethyst: "#B388FF",
        ink: "#17111F",
        muted: "#6B6475",
        cyan: "#5CC8FF",
        mint: "#73E2B7"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        glow: "0 22px 80px rgba(179, 136, 255, 0.28)",
        soft: "0 18px 70px rgba(47, 18, 84, 0.09)"
      }
    }
  },
  plugins: []
};
