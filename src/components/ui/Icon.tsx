interface IconProps {
  name: string;
  className?: string;
  ariaLabel?: string;
}

export function Icon({ name, className = 'text-[20px]', ariaLabel }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
    >
      {name}
    </span>
  );
}
