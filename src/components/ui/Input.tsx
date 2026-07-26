import type { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: ReactNode;
  error?: string;
}

export function Input({ label, error, id, className = '', disabled, ...props }: InputProps) {
  const errorId = error && id ? `${id}-error` : undefined;

  const stateClasses = error
    ? 'border-danger focus-visible:outline-danger/50'
    : 'border-border-hairline focus-ring';

  return (
    <div>
      {label && (
        <label htmlFor={id} className="mb-xs block text-body-sm text-text-secondary">
          {label}
        </label>
      )}
      <input
        id={id}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        className={`min-h-11 w-full rounded-sm border bg-bg-app px-md py-md text-body-sm text-text-primary transition-base md:min-h-0 disabled:cursor-not-allowed disabled:opacity-50 ${stateClasses} ${className}`}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-xs text-body-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
