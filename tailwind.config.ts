import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
    darkMode: "class",
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
        extend: {
                colors: {
                        // Luxury Medical Theme Colors
                        background: 'hsl(var(--background))',
                        foreground: 'hsl(var(--foreground))',
                        card: {
                                DEFAULT: 'hsl(var(--card))',
                                foreground: 'hsl(var(--card-foreground))'
                        },
                        popover: {
                                DEFAULT: 'hsl(var(--popover))',
                                foreground: 'hsl(var(--popover-foreground))'
                        },
                        primary: {
                                DEFAULT: 'hsl(var(--primary))',
                                foreground: 'hsl(var(--primary-foreground))'
                        },
                        secondary: {
                                DEFAULT: 'hsl(var(--secondary))',
                                foreground: 'hsl(var(--secondary-foreground))'
                        },
                        muted: {
                                DEFAULT: 'hsl(var(--muted))',
                                foreground: 'hsl(var(--muted-foreground))'
                        },
                        accent: {
                                DEFAULT: 'hsl(var(--accent))',
                                foreground: 'hsl(var(--accent-foreground))'
                        },
                        destructive: {
                                DEFAULT: 'hsl(var(--destructive))',
                                foreground: 'hsl(var(--destructive-foreground))'
                        },
                        border: 'hsl(var(--border))',
                        input: 'hsl(var(--input))',
                        ring: 'hsl(var(--ring))',
                        chart: {
                                '1': 'hsl(var(--chart-1))',
                                '2': 'hsl(var(--chart-2))',
                                '3': 'hsl(var(--chart-3))',
                                '4': 'hsl(var(--chart-4))',
                                '5': 'hsl(var(--chart-5))'
                        },
                        // Custom luxury medical colors
                        'medical-gold': {
                                50: '#fffbf0',
                                100: '#fef7e8',
                                200: '#fdecc8',
                                300: '#fbd994',
                                400: '#f8bf56',
                                500: '#f5a624',
                                600: '#d4881a',
                                700: '#ad6c16',
                                800: '#885517',
                                900: '#6d4417',
                                950: '#3d2409'
                        },
                        'medical-blue': {
                                50: '#f0f9ff',
                                100: '#e0f2fe',
                                200: '#bae6fd',
                                300: '#7dd3fc',
                                400: '#38bdf8',
                                500: '#0ea5e9',
                                600: '#0284c7',
                                700: '#0369a1',
                                800: '#075985',
                                900: '#0c4a6e',
                                950: '#082f49'
                        },
                        'skin-tone': {
                                50: '#fdf6f3',
                                100: '#faede7',
                                200: '#f3dac9',
                                300: '#eabf96',
                                400: '#dfa16b',
                                500: '#d4884a',
                                600: '#b56f3d',
                                700: '#935a35',
                                800: '#764a2e',
                                900: '#5e3d26',
                                950: '#321f11'
                        }
                },
                borderRadius: {
                        lg: 'var(--radius)',
                        md: 'calc(var(--radius) - 2px)',
                        sm: 'calc(var(--radius) - 4px)'
                },
                fontFamily: {
                        'persian': ['Iran Sans', 'system-ui', 'sans-serif'],
                        'english': ['Inter', 'system-ui', 'sans-serif'],
                        'satoshi': ['Satoshi', 'system-ui', 'sans-serif']
                },
                animation: {
                        'fade-in': 'fadeIn 0.6s ease-in-out',
                        'slide-up': 'slideUp 0.6s ease-out',
                        'bounce-soft': 'bounceSoft 2s infinite',
                        'glow': 'glow 2s ease-in-out infinite alternate'
                },
                keyframes: {
                        fadeIn: {
                                '0%': { opacity: '0' },
                                '100%': { opacity: '1' }
                        },
                        slideUp: {
                                '0%': { transform: 'translateY(20px)', opacity: '0' },
                                '100%': { transform: 'translateY(0)', opacity: '1' }
                        },
                        bounceSoft: {
                                '0%, 100%': { transform: 'translateY(0)' },
                                '50%': { transform: 'translateY(-10px)' }
                        },
                        glow: {
                                '0%': { boxShadow: '0 0 20px rgba(245, 166, 36, 0.3)' },
                                '100%': { boxShadow: '0 0 30px rgba(245, 166, 36, 0.6)' }
                        }
                }
        }
  },
  plugins: [tailwindcssAnimate],
};
export default config;
