// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export const content = [
    "./src/**/*.{js,ts,jsx,tsx}", // adjust depending on your folder
];
export const theme = {
    extend: {
        textShadow: {
            sm: '1px 1px 2px rgba(0,0,0,0.25)',
            DEFAULT: '2px 2px 4px rgba(0,0,0,0.3)',
            lg: '4px 4px 6px rgba(0,0,0,0.35)',
        },
    },
};
export const plugins = [
    function ({ addUtilities, theme }) {
        const shadows = theme('textShadow');
        const utilities = Object.entries(shadows).map(([key, value]) => {
            const className = key === 'DEFAULT' ? '.text-shadow' : `.text-shadow-${key}`;
            return {
                [className]: { textShadow: value },
            };
        });
        addUtilities(utilities);
    },
];
