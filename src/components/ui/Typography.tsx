import type { ReactNode } from 'react';

interface EyebrowLabelProps {
  children: ReactNode;
  muted?: boolean;
  className?: string;
}

export function EyebrowLabel({ children, muted = false, className = '' }: EyebrowLabelProps) {
  return (
    <span
      className={`font-label text-label-sm uppercase ${
        muted ? 'text-on-surface-variant' : 'text-primary-hover'
      } ${className}`.trim()}
    >
      {children}
    </span>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, className = '' }: SectionHeadingProps) {
  return (
    <div className={`flex flex-col gap-gutter-xs ${className}`.trim()}>
      <EyebrowLabel>{eyebrow}</EyebrowLabel>
      <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
        {title}
      </h2>
    </div>
  );
}
