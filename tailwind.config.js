/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm keepsake palette
        cream: "#FBF6EE",
        ivory: "#FFFDF9",
        clay: "#C97B63", // primary accent (warm terracotta / clay)
        "clay-dark": "#B0654E",
        blush: "#E8C9BE",
        sage: "#8FA68A", // secondary accent (soft eucalyptus)
        "sage-dark": "#728C6D",
        cocoa: "#4A403A", // primary text (warm charcoal)
        "cocoa-soft": "#6B5F57",
      },
      fontFamily: {
        // Distinctive warm serif for display, soft humanist sans for body
        display: ['"Fraunces"', "Georgia", "serif"],
        body: ['"Mulish"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 30px -12px rgba(74, 64, 58, 0.18)",
        lift: "0 22px 45px -18px rgba(74, 64, 58, 0.30)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
