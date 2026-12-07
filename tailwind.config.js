/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
      },
      colors: {
        textPrimary: 'var(--color-text-primary)',
        textSecondary: 'var(--color-text-secondary)',
        textTertiary: 'var(--color-text-tertiary)',
        textInverse: 'var(--color-text-inverse)',
        surfaceBase: 'var(--color-surface-base)',
        surfaceMuted: 'var(--color-surface-muted)',
        surfaceRaised: 'var(--color-surface-raised)',
        borderStrong: 'var(--color-border-strong)',
        whatsapp: 'var(--color-accent-whatsapp)',
      },
      spacing: {
        s1: 'var(--space-1)',
        s2: 'var(--space-2)',
        s3: 'var(--space-3)',
        s4: 'var(--space-4)',
        s5: 'var(--space-5)',
        s6: 'var(--space-6)',
        s7: 'var(--space-7)',
        s8: 'var(--space-8)',
      },
      borderRadius: {
        xs: 'var(--radius-xs)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        step7: 'var(--radius-step7)',
        step8: 'var(--radius-step8)',
      },
      boxShadow: {
        cta: 'var(--shadow-1)',
        insetWarm: 'var(--shadow-2)',
        whatsapp: 'var(--shadow-3)',
      },
      transitionDuration: {
        instant: 'var(--motion-instant)',
        fast: 'var(--motion-fast)',
        normal: 'var(--motion-normal)',
        slow: 'var(--motion-slow)',
        slower: 'var(--motion-slower)',
      },
    },
  },
  plugins: [],
};
