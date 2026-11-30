/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        black: "#000",
        gray: {
          "100": "#292524",
          "200": "#1c1917",
        },
        gainsboro: {
          "100": "#e5e7eb",
          "200": "#e6e6e6",
        },
        lightgray: {
          "100": "#d6d3d1",
          "200": "rgba(214, 211, 209, 0.71)",
        },
        darkgray: "#a8a29e",
        dimgray: {
          "100": "#78716c",
          "200": "#4f4d4a",
        },
        white: "#fff",
      },
      spacing: {},
      fontFamily: {
        inter: "Inter",
      },
      borderRadius: {
        "9980xl": "9999px",
      },
    },
    fontSize: {
      base: "16px",
      "17xl": "36px",
      "10xl": "29px",
      "3xl": "22px",
      sm: "14px",
      "5xl": "24px",
      lgi: "19px",
      xl: "20px",
      "11xl": "30px",
      lg: "18px",
      "77xl": "96px",
      "29xl": "48px",
      inherit: "inherit",
    },
    screens: {
      mq1525: {
        raw: "screen and (max-width: 1525px)",
      },
      mq1225: {
        raw: "screen and (max-width: 1225px)",
      },
      mq850: {
        raw: "screen and (max-width: 850px)",
      },
      mq450: {
        raw: "screen and (max-width: 450px)",
      },
    },
  },
  corePlugins: {
    preflight: false,
  },
};
