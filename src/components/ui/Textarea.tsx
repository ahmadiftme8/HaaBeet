import type { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, id, className = '', ...props }: TextareaProps) {
  const errorId = error && id ? `${id}-error` : undefined;

  return (
    <div>
      {label && (
        <label htmlFor={id} className="mb-xs block text-body-sm text-text-secondary">
          {label}
        </label>
      )}
      <textarea
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        className={`w-full rounded-sm border bg-bg-app px-sm py-sm text-body-sm text-text-primary focus-ring ${
          error ? 'border-danger' : 'border-border-hairline'
        } ${className}`}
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
