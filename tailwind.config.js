/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      spacing: {
        xs: 'var(--space-xs)',
        sm: 'var(--space-sm)',
        md: 'var(--space-md)',
        lg: 'var(--space-lg)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
      },
      colors: {
        fg: 'var(--color-fg)',
        bg: 'var(--color-bg)',
        accent: 'var(--color-accent)',
        danger: 'var(--color-danger)',
      },
    },
  },
  plugins: [],
};
