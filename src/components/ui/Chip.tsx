import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface FilterChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active: boolean;
  children: ReactNode;
}

export function FilterChip({ active, children, className = '', ...rest }: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`min-h-[40px] md:min-h-[36px] px-4 py-1.5 rounded-full font-label text-label-md transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
        active
          ? 'bg-primary text-on-primary shadow-neu-filter-active'
          : 'bg-surface text-on-surface-variant shadow-neu-chip hover:text-primary-hover'
      } ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}

interface TechTagProps {
  children: ReactNode;
  variant?: 'outlined' | 'extruded';
  className?: string;
}

export function TechTag({ children, variant = 'outlined', className = '' }: TechTagProps) {
  if (variant === 'extruded') {
    return (
      <span
        className={`px-3 py-2 rounded bg-surface text-on-surface font-code text-code-sm shadow-neu-tile ${className}`.trim()}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      className={`px-2.5 py-1 rounded bg-surface-highlight border border-divider font-code text-code-sm text-on-surface ${className}`.trim()}
    >
      {children}
    </span>
  );
}
