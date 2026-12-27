import type { HTMLAttributes, ReactNode } from 'react';

interface SurfaceCardProps extends HTMLAttributes<HTMLElement> {
  as?: 'article' | 'div';
  hoverLift?: boolean;
  hoverSurface?: boolean;
  children: ReactNode;
}

export function SurfaceCard({
  as = 'article',
  hoverLift = false,
  hoverSurface = false,
  className = '',
  children,
  ...rest
}: SurfaceCardProps) {
  const Component = as;
  const interactiveClasses = [
    hoverSurface ? 'hover:bg-surface-highlight' : '',
    hoverLift ? 'hover:-translate-y-0.5' : '',
    hoverSurface || hoverLift ? 'transition-all duration-card-lift ease-card-lift' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component
      className={`p-card-pad rounded-md bg-surface shadow-neu-raised ${interactiveClasses} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
}
