import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#0ea5e9",
        clean: "#1e293b",
        dirty: "#f97316",
      },
      backgroundImage: {
        mesh: [
          "radial-gradient(circle at 18% 16%, rgba(14, 165, 233, 0.35), transparent 35%)",
          "radial-gradient(circle at 82% 12%, rgba(249, 115, 22, 0.28), transparent 32%)",
          "radial-gradient(circle at 52% 82%, rgba(59, 130, 246, 0.24), transparent 40%)",
        ].join(","),
      },
      boxShadow: {
        glow: "0 0 0 2px rgba(56, 189, 248, 0.55), 0 0 24px rgba(56, 189, 248, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
