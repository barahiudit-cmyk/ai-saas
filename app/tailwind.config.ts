// tailwind.config.ts
import { Config } from 'tailwindcss';

// tailwind.config.ts
const config: Config = {
  theme: {
    extend: {
      colors: {
        background: "#020408", // Reference dark
        surface: "#FFFFFF",    // Feature section background
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Premium clean typography
      },
    },
  },
};