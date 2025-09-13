const color = "#f77b37"; // Primary Orange

const config = {
  content: [
    "./src/pages/**/*.{js,jsx,mdx}",
    "./src/components/**/*.{js,jsx,mdx}",
    "./src/app/**/*.{js,jsx,mdx}",
  ],
  theme: {
    fontSize: {
      xxs: ["11px", "16px"],
      xs: ["12px", "18px"],
      sm: ["13px", "20px"],
      para: ["14px", "22px"],
      base: ["16px", "24px"],
      md: ["17px", "26px"],
      lg: ["18px", "28px"],
      xl: [
        "22px",
        {
          lineHeight: "32px",
          letterSpacing: "-0.01em",
        },
      ],
      "2xl": [
        "26px",
        {
          lineHeight: "2rem",
          letterSpacing: "-0.01em",
          fontWeight: "500",
        },
      ],
      "3xl": ["32px", { lineHeight: "40px", fontWeight: "600" }],
      "4xl": ["40px", { lineHeight: "48px", fontWeight: "700" }],
      "5xl": ["48px", { lineHeight: "56px", fontWeight: "700" }],
    },
    screens: {
      sm: "639px",
      md: "767px",
      lg: "989px",
      xl: "1199px",
      "2xl": "1440px", // matches your canvas width
    },
    extend: {
      colors: {
        primary: color, // Orange
        accent: "#fedd24", // Yellow
        test: "#FFAF45",
        secondary: "#FED7AA",
        lightgray: "#F7F7F8",
        limeyellow: "#FDBF50",
        navyblack: "#2A2C41",
        navyblacklite: "#ceced6",
        graytext: "#212221",
      },
      fontFamily: {
        heading: ["Open Sans", "sans-serif"], // Primary heading
        secondary: ["Oswald", "sans-serif"], // Secondary heading
        body: ["Lato", "sans-serif"], // Body text
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      const newUtilities = {
        ".hide-scrollbar": {
          "-ms-overflow-style": "none" /* Internet Explorer 10+ */,
          "scrollbar-width": "none" /* Firefox */,
        },
        ".hide-scrollbar::-webkit-scrollbar": {
          display: "none" /* WebKit */,
        },
      };
      addUtilities(newUtilities, ["responsive", "hover"]);
    },
  ],
};

export default config;
