export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  darkMode: 'selector',
  theme: {
    extend: {
      colors: {
        shell: 'var(--ft-shell)',
        'shell-2': 'var(--ft-shell-2)',
        surface: 'var(--ft-surface)',
        'surface-2': 'var(--ft-surface-2)',
        'surface-3': 'var(--ft-surface-3)',
        line: 'var(--ft-line)',
        'line-strong': 'var(--ft-line-strong)',
        amber: 'var(--ft-amber)',
        'amber-2': 'var(--ft-amber-2)',
        gold: 'var(--ft-gold)',
        'amber-soft': 'var(--ft-amber-soft)',
        ink: 'var(--ft-text)',
        'ink-2': 'var(--ft-text-2)',
        'ink-3': 'var(--ft-text-3)',
        success: 'var(--ft-success)',
        'success-soft': 'var(--ft-success-soft)',
        error: 'var(--ft-error)',
        'error-soft': 'var(--ft-error-soft)',
        warn: 'var(--ft-warn)',
        'warn-soft': 'var(--ft-warn-soft)',
        info: 'var(--ft-info)',
        'info-soft': 'var(--ft-info-soft)'
      },
      fontFamily: {
        sans: ['Vazirmatn', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'monospace']
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem'
      }
    }
  }
}