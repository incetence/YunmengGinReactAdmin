interface IconProps {
  name: string;
  className?: string;
}

export function Icon({ name, className = 'text-base' }: IconProps) {
  return (
    <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
      {name}
    </span>
  );
}
