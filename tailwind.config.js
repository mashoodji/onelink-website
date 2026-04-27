/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0A2472', // Deep Navy Blue (as specified)
                    dark: '#0F172A',    // Deeper navy
                },
                accent: {
                    DEFAULT: '#C6A43F', // Rich Gold (as specified)
                    light: '#D4AF37',   // Sophisticated Gold
                    teal: '#0D9488',    // Teal Accent
                },
                neutral: {
                    dark: '#1F2937',
                    light: '#F8FAFC',
                },
            },
            fontFamily: {
                heading: ['Cormorant Garamond', 'serif'],
                sans: ['Inter', 'sans-serif'],
            },
            typography: (theme) => ({
                DEFAULT: {
                    css: {
                        '--tw-prose-body': theme('colors.slate.700'),
                        '--tw-prose-headings': theme('colors.slate.900'),
                        '--tw-prose-links': theme('colors.teal.600'),
                        '--tw-prose-bold': theme('colors.slate.900'),
                        '--tw-prose-code': theme('colors.slate.800'),
                        '--tw-prose-quotes': theme('colors.slate.600'),
                        fontFamily: theme('fontFamily.sans').join(', '),
                        maxWidth: 'none',
                    },
                },
            }),
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
}

