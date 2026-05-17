import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          50: "#FDFBF7",
          100: "#F8F3E8",
          200: "#EDE4D3",
          300: "#D9C9A8",
          400: "#BBA87D",
          500: "#9D8652",
        },
        ink: {
          50: "#4A4A4A",
          100: "#3D3D3D",
          200: "#2D2D2D",
          300: "#1D1D1D",
          900: "#0A0A0A",
        },
        accent: {
          red: "#8B0000",
          blue: "#1E3A5F",
          gold: "#B8860B",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Merriweather", "serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "paper-texture":
          "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.08%22/%3E%3C/svg%3E')",
      },
    },
  },
  plugins: [],
};
export default config;