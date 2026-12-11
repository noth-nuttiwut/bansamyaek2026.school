/**
 * Button classes from docs/design/DESIGN_SYSTEM.md §4. A class helper (not a component) so the same
 * look applies to <Link>, <a> and <button> without nesting interactive elements.
 */
export type ButtonVariant = 'primary' | 'accent' | 'outline';

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-6 py-2.5 font-heading font-semibold transition-colors';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-fg hover:bg-primary-hover',
  accent: 'bg-accent text-accent-fg hover:bg-accent-hover',
  outline: 'border border-border-strong bg-surface-raised text-brand hover:bg-brand-soft',
};

export function buttonStyles(variant: ButtonVariant = 'primary', className = '') {
  return `${base} ${variants[variant]} ${className}`.trim();
}
