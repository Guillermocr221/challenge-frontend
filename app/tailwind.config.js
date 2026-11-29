const { platformSelect } = require("nativewind/theme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: "#00E2C0",
        "brand-pressed": "#00CBAE",
        "brand-disabled": "#B5F2E4",
        ink: "#060F26",
        muted: "#475569",
        surface: "#FFFFFF",
        "surface-muted": "#F3F5F8",
        outline: "#8B95A5",
        focus: "#067668",
        info: "#E4F3FF",
        danger: "#B42318",
      },
      fontFamily: {
        body: platformSelect({ android: "sans-serif", ios: "System", default: "system-ui" }),
      },
      fontSize: {
        title: ["24px", "32px"],
        body: ["16px", "24px"],
        label: ["14px", "20px"],
        caption: ["12px", "16px"],
      },
      spacing: {
        gutter: "24px",
        control: "48px",
      },
      borderRadius: {
        control: "8px",
        card: "16px",
      },
    },
  },
};
