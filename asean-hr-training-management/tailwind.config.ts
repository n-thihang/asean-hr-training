import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      borderColor: {
        "red-light": "#B60005",
        "gray": "#E9E9E9"
      },
      backgroundColor: {
        "red-light": "#B60005",
      },
      textColor: {
        black: "rgba(33, 47, 63, 1)",
        "red-light": "#B60005",
        "white-90": "rgba(255, 255, 255, 0.9)",
        "black-90": "rgba(33, 47, 63, 0.9)",
        "black-75": "rgba(33, 47, 63, 0.75)",
        "gray-text": "rgba(156, 163, 175, 1)"
      },
      padding: {
        'menu-item': '10px 10px 10px 20px',
      },
      colors: {
        'red-light': '#B60005'
      }
    },
  },
  plugins: [],
};
export default config;
