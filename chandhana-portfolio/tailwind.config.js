/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FBF5EE",
        lavender: "#EDE3F8",
        "lavender-deep": "#D9C7F0",
        peach: "#FFE7D2",
        "peach-deep": "#F9C9A0",
        mint: "#DFF2E6",
        "mint-deep": "#BFE3CE",
        blush: "#FCE1E7",
        "blush-deep": "#F6BFCC",
        butter: "#FCEFC7",
        "butter-deep": "#F0DE9A",
        plum: "#332A3D",
        "plum-soft": "#5B4E68",
        violet: "#8B6FC9",
        "violet-deep": "#6F4FB0",
        coral: "#F0987A",
        "coral-deep": "#E17652",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
      },
      boxShadow: {
        soft: "0 6px 20px -6px rgba(51, 42, 61, 0.15)",
        "soft-lg": "0 14px 36px -10px rgba(51, 42, 61, 0.22)",
        card: "0 2px 0 0 rgba(51, 42, 61, 0.06), 0 10px 26px -12px rgba(51, 42, 61, 0.18)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
    },
  },
  plugins: [],
};
