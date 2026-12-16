import type { Config } from "tailwindcss"
import screens from "./tailwind.screens";

// Scales every text-* size (and its line height) proportionally.
// 1 = Tailwind defaults; 1.0625 = 16px body text becomes 17px.
const FONT_SCALE = 1.0625

// Tailwind's default type scale: [font-size rem, line-height rem | unitless]
const baseFontSizes: Record<string, [number, number | string]> = {
  xs: [0.75, 1],
  sm: [0.875, 1.25],
  base: [1, 1.5],
  lg: [1.125, 1.75],
  xl: [1.25, 1.75],
  '2xl': [1.5, 2],
  '3xl': [1.875, 2.25],
  '4xl': [2.25, 2.5],
  '5xl': [3, '1'],
  '6xl': [3.75, '1'],
  '7xl': [4.5, '1'],
  '8xl': [6, '1'],
  '9xl': [8, '1'],
}

const round = (n: number) => Math.round(n * 1000) / 1000

const fontSize = Object.fromEntries(
  Object.entries(baseFontSizes).map(([key, [size, lineHeight]]) => [
    key,
    [
      `${round(size * FONT_SCALE)}rem`,
      { lineHeight: typeof lineHeight === 'number' ? `${round(lineHeight * FONT_SCALE)}rem` : lineHeight },
    ],
  ]),
) as Record<string, [string, { lineHeight: string }]>

const config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
	],
  prefix: "",
  theme: {
    screens,
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    fontSize,
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        serif: ['var(--font-serif)', 'serif'],
      },
      colors: {
        ivory: '#F5F1EB',
        sand: '#ECE5DC',
        'card-custom': '#FAF7F2',
        charcoal: '#4A4644',
        'warm-gray': '#5C5450',
        sage: '#A8B2A1',
        'dusty-blue': '#7E93A3',
        woodland: '#2F2D31',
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
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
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
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config