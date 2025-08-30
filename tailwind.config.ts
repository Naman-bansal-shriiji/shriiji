// tailwind.config.ts
import type { Config } from "tailwindcss"
import { fontFamily as defaultFontFamily } from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },

        // 🌈 Shriiji Detergents Custom Palette
        "dark-purple": "#431079",
        "light-purple": "#f7eaff",
        "button-yellow": "#ffd644",
        "dark-text": "#212121",
        "light-text": "#ffffff",
        "soft-blue": "#d9e4ff",
      },

      fontFamily: {
        // Add the new 'arya' font family here
        arya: ["Arya", ...defaultFontFamily.sans],
        sans: ["var(--font-gotham)", ...defaultFontFamily.sans],
        raleway: ["Raleway", ...defaultFontFamily.sans],
        lobster: ["Lobster", ...defaultFontFamily.sans],
        madimi: ["MadimiOne", ...defaultFontFamily.sans],
      },

      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        full: "9999px",
        xl: "1rem",
        "2xl": "1.5rem",
      },

      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        // --- ADDED NEW KEYFRAMES FOR ROTATE WARNING ---
        rotate: {
          '0%': { transform: 'rotate(0deg)' },
          '50%': { transform: 'rotate(-90deg)' },
          '100%': { transform: 'rotate(-90deg)' },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        // --- ADDED NEW ANIMATION FOR ROTATE WARNING ---
        rotate: 'rotate 1.5s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config