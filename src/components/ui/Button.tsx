import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon } from './Icon';

export type ButtonVariant = 'primary' | 'secondary' | 'with-icon' | 'icon';

interface BaseButtonProps {
  variant?: ButtonVariant;
  icon?: string;
  iconPosition?: 'leading' | 'trailing';
  children?: ReactNode;
  className?: string;
}

type ButtonAsButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchorProps = BaseButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsAnchorProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary shadow-neu-primary hover:bg-primary-hover hover:-translate-y-0.5 active:translate-y-0 disabled:bg-primary/50 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0',
  secondary:
    'min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-surface text-on-surface shadow-neu-button hover:bg-surface-highlight hover:text-primary-hover hover:-translate-y-0.5 active:shadow-neu-pressed disabled:text-on-surface-variant disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0',
  'with-icon':
    'min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-surface text-primary-hover shadow-neu-button hover:bg-primary hover:text-on-primary hover:-translate-y-0.5 active:translate-y-0',
  icon:
    'w-12 h-12 inline-flex items-center justify-center rounded bg-surface text-on-surface shadow-neu-button hover:bg-surface-highlight hover:text-primary-hover hover:-translate-y-0.5 active:shadow-neu-pressed',
};

const FOCUS_CLASSES =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-all duration-state-change ease-state-change';

export function Button({
  variant = 'primary',
  icon,
  iconPosition = 'leading',
  children,
  className = '',
  ...rest
}: ButtonProps) {
  const combinedClassName = `${VARIANT_CLASSES[variant]} ${FOCUS_CLASSES} ${className}`.trim();

  const content =
    variant === 'icon' ? (
      icon ? <Icon name={icon} className="text-[20px]" /> : children
    ) : (
      <>
        {icon && iconPosition === 'leading' && <Icon name={icon} className="text-[18px]" />}
        {children && <span className="font-label text-label-lg">{children}</span>}
        {icon && iconPosition === 'trailing' && <Icon name={icon} className="text-[18px]" />}
      </>
    );

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...anchorProps } = rest;
    const isExternal = href.startsWith('http://') || href.startsWith('https://');
    return (
      <a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className={combinedClassName}
        {...anchorProps}
      >
        {content}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={combinedClassName} {...buttonProps}>
      {content}
    </button>
  );
}
