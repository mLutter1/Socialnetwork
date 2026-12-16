/** @type {import('tailwindcss').Config} */
const plugin = require("tailwindcss/plugin");

module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      colors: {
        // surfaces
        primary: "#ffffff", // cards / panels
        secondary: "#f1f5f9", // app background & inner tiles
        // brand
        accent: "#4f46e5",
        accentDark: "#4338ca",
        accentSoft: "#eef2ff",
        // text & lines
        txtColor: "#1e293b",
        muted: "#64748b",
        brdr: "#e2e8f0",
        error: "#ef4444",
        valid: "#22c55e",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 16px rgba(15, 23, 42, 0.06)",
        lift: "0 8px 30px rgba(15, 23, 42, 0.10)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.125rem",
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities }) {
      addUtilities({
        ".attentionBG": {
          "background-color": "#fffbeb",
          border: "1px solid #fde68a",
          padding: "1rem",
          "border-radius": "0.875rem",
          "margin-top": "1rem",
          width: "100%",
        },
        ".basicButton": {
          "margin-top": "0.5rem",
          transition: "all 0.2s ease",
          "background-color": "#4f46e5",
          color: "#ffffff",
          "font-weight": "600",
          "border-radius": "0.75rem",
          padding: "0.6rem 1rem",
          width: "100%",
        },
        ".customButton:hover": {
          "background-color": "#4338ca",
        },
      });
    }),
  ],
};
