import type { PomodoroPhase, PomodoroSettings } from '../types';

export function clampMinutes(value: number, min = 1, max = 90): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}

export function durationMsForPhase(
  phase: PomodoroPhase,
  settings: PomodoroSettings,
): number {
  switch (phase) {
    case 'focus':
      return settings.focusMinutes * 60_000;
    case 'shortBreak':
      return settings.shortBreakMinutes * 60_000;
    case 'longBreak':
      return settings.longBreakMinutes * 60_000;
  }
}

export function formatCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export interface PhaseTransition {
  phase: PomodoroPhase;
  completedFocusSessions: number;
  totalFocusCompleted: number;
}

/**
 * Advance to the next pomodoro phase after the current one finishes.
 * After N focus sessions, the next break is a long break and the cycle resets.
 */
export function nextPhaseAfterComplete(
  current: PomodoroPhase,
  completedFocusSessions: number,
  totalFocusCompleted: number,
  sessionsUntilLongBreak: number,
): PhaseTransition {
  const cycleLength = Math.max(1, sessionsUntilLongBreak);

  if (current === 'focus') {
    const nextCompleted = completedFocusSessions + 1;
    const total = totalFocusCompleted + 1;

    if (nextCompleted >= cycleLength) {
      return {
        phase: 'longBreak',
        completedFocusSessions: 0,
        totalFocusCompleted: total,
      };
    }

    return {
      phase: 'shortBreak',
      completedFocusSessions: nextCompleted,
      totalFocusCompleted: total,
    };
  }

  return {
    phase: 'focus',
    completedFocusSessions,
    totalFocusCompleted,
  };
}

export function remainingMsNow(
  status: 'idle' | 'running' | 'paused',
  endsAt: number | null,
  remainingMs: number,
  now = Date.now(),
): number {
  if (status === 'running' && endsAt != null) {
    return Math.max(0, endsAt - now);
  }
  return Math.max(0, remainingMs);
}
