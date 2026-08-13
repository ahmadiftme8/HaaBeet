import { Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-primary font-bold text-text-inverse shadow-card enabled:hover:brightness-105',
  secondary:
    'border border-border-hairline bg-bg-surface text-text-primary enabled:hover:bg-bg-app',
  accent: 'bg-accent-coral font-bold text-text-on-accent enabled:hover:brightness-105',
  ghost:
    'border-2 border-brand-primary bg-transparent font-bold text-brand-primary enabled:hover:brightness-105',
  danger: 'bg-danger font-bold text-text-inverse shadow-card',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-11 px-lg py-xs text-body-sm md:min-h-0',
  md: 'min-h-11 px-xl py-sm text-body-sm md:min-h-0',
  /* Figma Button-primary/secondary md on mobile; Button/lg from md up */
  lg: 'min-h-0 px-xs py-xs text-body-lg font-semibold md:px-lg md:font-mono md:text-label-lg md:font-bold',
};

const interactionClasses: Record<ButtonSize, string> = {
  sm: 'rounded-full enabled:hover:scale-[1.02] active:scale-95',
  md: 'rounded-full enabled:hover:scale-[1.02] active:scale-95',
  lg: 'rounded-none enabled:hover:brightness-110 active:brightness-110',
};

const lgVariantClasses: Partial<Record<ButtonVariant, string>> = {
  primary: 'bg-brand-primary text-text-on-accent shadow-none',
  accent: 'bg-accent-coral text-text-on-accent shadow-none',
  ghost: 'border-2 border-brand-primary bg-transparent text-brand-primary shadow-none',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  className = '',
  type = 'button',
  disabled,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const isLg = size === 'lg';
  const resolvedVariant =
    isLg && lgVariantClasses[variant]
      ? lgVariantClasses[variant]
      : variantClasses[variant];

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-xs transition-base focus-ring disabled:pointer-events-none disabled:opacity-50 ${interactionClasses[size]} ${resolvedVariant} ${sizeClasses[size]} ${className}`}
      {...props}
      disabled={isDisabled}
      aria-busy={loading ? true : undefined}
    >
      {loading && (
        <Loader2 className="size-4 shrink-0 animate-spin" aria-hidden="true" />
      )}
      {children}
    </button>
  );
}
