import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171918",
        paper: "#f4f3ef",
        accent: "#c75c36",
        steel: "#a7aaa6",
      },
    },
  },
  plugins: [],
};

export default config;
