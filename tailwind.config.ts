import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Takaful civic palette — deep pine primary, saffron accent
        pine: {
          50: "#eef6f3", 100: "#d5eae2", 200: "#aed6c8", 300: "#7dbba7",
          400: "#4d9c85", 500: "#2f7f69", 600: "#1f6553", 700: "#175243",
          800: "#134237", 900: "#0f362e", 950: "#081e19",
        },
        saffron: {
          50: "#fdf8ec", 100: "#f9ecca", 200: "#f3d891", 300: "#ecc058",
          400: "#e6a92f", 500: "#d78f1d", 600: "#b96e16", 700: "#945016",
          800: "#7a4019", 900: "#663518",
        },
        ink: {
          50: "#f5f7f6", 100: "#e6eae8", 200: "#cfd8d4", 300: "#aab9b3",
          400: "#7e948c", 500: "#5f776f", 600: "#4b6059", 700: "#3e4f4a",
          800: "#34413d", 900: "#171f1d", 950: "#0d1412",
        },
        surface: {
          light: "#f6f7f4",
          card: "#ffffff",
          dark: "#101816",
          "dark-card": "#17211e",
        },
      },
      fontFamily: {
        sans: ["'IBM Plex Sans Arabic'", "'IBM Plex Sans'", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgb(13 20 18 / 0.05), 0 4px 16px -8px rgb(13 20 18 / 0.10)",
        pop: "0 8px 32px -8px rgb(13 20 18 / 0.25)",
      },
      borderRadius: { xl: "0.9rem", "2xl": "1.25rem" },
    },
  },
  plugins: [],
} satisfies Config;
