import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#FFFFEB',
          card: '#F5F5DC',
          border: '#E5E5E5',
          text: '#1A1A1A',
          muted: '#6B6B6B',
          btn: '#000000',
        },
        pill: {
          recording: '#FF4500',
          transcribing: '#8B5CF6',
          inserting: '#22C55E',
        }
      },
    },
  },
  plugins: [],
};

export default config;
