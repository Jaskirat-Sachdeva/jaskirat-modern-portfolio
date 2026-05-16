import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#06111f",
        panel: "#0d1728",
        neon: "#5ee7ff",
        violet: "#8b5cf6"
      },
      boxShadow: {
        glow: "0 0 40px rgba(94, 231, 255, 0.18)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};
export default config;
