const { platformSelect } = require("nativewind/theme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary:{DEFAULT: "#00E3C2", ultralight:"#B2E7DF", lighter: "#B2E7DF"},
        secondary:{DEFAULT:"#060F26", light:"#2D313D", lighter:"#606B89"},
        gray:{
          10: "#F6F6F9",
          20: "#EFF0F6",
          21: "#EEEDED",
          25: "#E0E0E0",
          40: "#A7A7A7",
          60: "#686868"
        },
        success: { DEFAULT: "#05BE50", light: "#D9FFE8" },
        warning: { DEFAULT: "#FF3D4A", light: "#F1E1E4" },
        informative: { DEFAULT: "#453DD3", lighter: "#D2E9FF", ultralight: "#E8EEF4", dark: "#082774" },
        brown: { DEFAULT: "#A67C52", lighter: "#F9F0E9", dark: "#7B3F0A"},
        azulkambista: "#060F26",
        tertiary: "#2DB4FF"
      },
      fontFamily: {
        montserrat: ["Montserrat_400Regular"],
        "montserrat-medium": ["Montserrat_500Medium"],
        "montserrat-semibold": ["Montserrat_600SemiBold"],
        "montserrat-bold": ["Montserrat_700Bold"],
        "montserrat-black": ["Montserrat_900Black"],
      },
      fontSize: {
        title: ["24px", "32px"],
        body: ["16px", "24px"],
        label: ["14px", "20px"],
        caption: ["12px", "16px"],
        "b1-app": ["16px", { lineHeight: "20px" }],
        "b2-app": ["14px", { lineHeight: "14px" }],
        "b3-app": ["12px", { lineHeight: "12px" }],
        "h2-app": ["20px", { lineHeight: "20px" }],
        body2: ["14px", { lineHeight: "20px" }],
        body3: ["12px", { lineHeight: "12px" }],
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
