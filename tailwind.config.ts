import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#091413",
        secondary: "#285A48",
        accent: "#408A71",
        light: "#B0E4CC",

        warm: "#FFF1D3",
        peach: "#FFB090",
        pink: "#CA5995",
        purple: "#5D1C6A",
      },
    },
  },
  plugins: [],
};

export default config;