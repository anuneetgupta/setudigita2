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
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: {
                    DEFAULT: "#0f172a", // slate-900 (Deep Blue/Charcoal)
                    light: "#334155", // slate-700
                },
                secondary: {
                    DEFAULT: "#f8fafc", // slate-50 (Light Grey)
                    dark: "#e2e8f0", // slate-200
                },
                accent: {
                    DEFAULT: "#f59e0b", // amber-500 (Subtle Gold/Saffron)
                    muted: "#d97706", // amber-600
                },
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'sans-serif'],
            },
        },
    },
    plugins: [],
};
export default config;
