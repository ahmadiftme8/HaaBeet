'use client';

import type { PomodoroPhase } from '../types';

const SIZE = 220;
const STROKE = 10;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const PHASE_STROKE: Record<PomodoroPhase, string> = {
  focus: 'stroke-brand-primary',
  shortBreak: 'stroke-accent-teal',
  longBreak: 'stroke-accent-amber',
};

interface PomodoroRingProps {
  progress: number;
  phase: PomodoroPhase;
  label: string;
  time: string;
  size?: 'md' | 'lg';
}

export function PomodoroRing({
  progress,
  phase,
  label,
  time,
  size = 'md',
}: PomodoroRingProps) {
  const offset = CIRCUMFERENCE * (1 - progress);
  const dimensionClass = size === 'lg' ? 'size-64 md:size-72' : 'size-52';

  return (
    <div className={`relative mx-auto ${dimensionClass}`} role="img" aria-label={`${label}: ${time}`}>
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="size-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          strokeWidth={STROKE}
          className="stroke-border-hairline"
        />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          className={`${PHASE_STROKE[phase]} transition-[stroke-dashoffset] duration-base ease-out`}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
        <p className="text-body-sm uppercase tracking-[0.12em] text-text-secondary">
          {label}
        </p>
        <p
          className={`font-semibold tabular-nums tracking-tight text-text-primary ${
            size === 'lg' ? 'text-display' : 'text-heading-xl'
          }`}
        >
          {time}
        </p>
      </div>
    </div>
  );
}
