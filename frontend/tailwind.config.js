/** @type {import('tailwindcss').Config} */
export const content = ["./src/**/*.{js,jsx,ts,tsx}"];
export const theme = {
  extend: {
    keyframes: {
      "slide-in-right": {
        from: { transform: "translateX(100%)", opacity: "0" },
        to: { transform: "translateX(0)", opacity: "1" },
      },
      "slide-in-left": {
        from: { transform: "translateX(-100%)", opacity: "0" },
        to: { transform: "translateX(0)", opacity: "1" },
      },
      "slide-in-up": {
        from: { transform: "translateY(100%)", opacity: "0" },
        to: { transform: "translateY(0)", opacity: "1" },
      },
      "fade-in": {
        from: { opacity: "0" },
        to: { opacity: "1" },
      },
    },
    animation: {
      "slide-in-right": "slide-in-right 300ms ease-out",
      "slide-in-left": "slide-in-left 300ms ease-out",
      "slide-in-up": "slide-in-up 300ms ease-out",
      "fade-in": "fade-in 300ms ease-out",
    },
  },
};
export const plugins = [];
