'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

type ThemeChoice = 'light' | 'dark' | 'system';

const options: {
  value: ThemeChoice;
  label: string;
  icon: typeof Sun;
}[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
];

interface ThemeToggleProps {
  className?: string;
  /** Compact icon-only control for tight headers */
  compact?: boolean;
  /** Use on dark/inverse surfaces such as the sidebar */
  variant?: 'default' | 'inverse';
}

export function ThemeToggle({
  className = '',
  compact = false,
  variant = 'default',
}: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeTheme = (mounted ? theme : 'light') as ThemeChoice;
  const isInverse = variant === 'inverse';

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={`inline-flex items-center rounded-full border p-0.5 ${
        isInverse
          ? 'border-text-inverse/15 bg-text-inverse/5'
          : 'border-border-hairline bg-bg-app'
      } ${className}`}
    >
      {options.map(({ value, label, icon: Icon }) => {
        const isActive = activeTheme === value;

        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={label === 'System' ? 'System preference' : `${label} mode`}
            title={label === 'System' ? 'System preference' : `${label} mode`}
            onClick={() => setTheme(value)}
            className={`inline-flex items-center justify-center gap-1 rounded-full transition-base focus-ring ${
              compact
                ? 'size-8'
                : 'min-h-9 flex-1 px-sm py-1 text-body-sm font-medium'
            } ${
              isActive
                ? 'bg-bg-surface text-text-primary shadow-card'
                : isInverse
                  ? 'text-text-inverse/70 hover:text-text-inverse'
                  : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            {!compact && <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
}
