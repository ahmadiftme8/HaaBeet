import { describe, expect, it } from 'vitest';

import {
  clampMinutes,
  durationMsForPhase,
  formatCountdown,
  nextPhaseAfterComplete,
  remainingMsNow,
} from './pomodoro';

import { DEFAULT_POMODORO_SETTINGS } from '../types';

describe('formatCountdown', () => {
  it('formats whole minutes and seconds', () => {
    expect(formatCountdown(25 * 60_000)).toBe('25:00');
    expect(formatCountdown(90_000)).toBe('01:30');
    expect(formatCountdown(0)).toBe('00:00');
  });

  it('ceils partial seconds so the display never jumps early', () => {
    expect(formatCountdown(1001)).toBe('00:02');
    expect(formatCountdown(1)).toBe('00:01');
  });
});

describe('nextPhaseAfterComplete', () => {
  it('moves from focus to a short break before the cycle ends', () => {
    expect(nextPhaseAfterComplete('focus', 0, 0, 4)).toEqual({
      phase: 'shortBreak',
      completedFocusSessions: 1,
      totalFocusCompleted: 1,
    });
  });

  it('moves to a long break after the Nth focus session and resets the cycle', () => {
    expect(nextPhaseAfterComplete('focus', 3, 7, 4)).toEqual({
      phase: 'longBreak',
      completedFocusSessions: 0,
      totalFocusCompleted: 8,
    });
  });

  it('returns to focus after either break', () => {
    expect(nextPhaseAfterComplete('shortBreak', 2, 2, 4)).toEqual({
      phase: 'focus',
      completedFocusSessions: 2,
      totalFocusCompleted: 2,
    });
    expect(nextPhaseAfterComplete('longBreak', 0, 4, 4)).toEqual({
      phase: 'focus',
      completedFocusSessions: 0,
      totalFocusCompleted: 4,
    });
  });
});

describe('durationMsForPhase', () => {
  it('uses settings minutes for each phase', () => {
    expect(durationMsForPhase('focus', DEFAULT_POMODORO_SETTINGS)).toBe(25 * 60_000);
    expect(durationMsForPhase('shortBreak', DEFAULT_POMODORO_SETTINGS)).toBe(5 * 60_000);
    expect(durationMsForPhase('longBreak', DEFAULT_POMODORO_SETTINGS)).toBe(15 * 60_000);
  });
});

describe('clampMinutes', () => {
  it('rounds and clamps to the allowed range', () => {
    expect(clampMinutes(0)).toBe(1);
    expect(clampMinutes(100)).toBe(90);
    expect(clampMinutes(12.6)).toBe(13);
  });
});

describe('remainingMsNow', () => {
  it('derives remaining time from endsAt while running', () => {
    expect(remainingMsNow('running', 1_000_000, 999, 999_000)).toBe(1_000);
  });

  it('uses stored remaining while paused or idle', () => {
    expect(remainingMsNow('paused', null, 12_000, 0)).toBe(12_000);
    expect(remainingMsNow('idle', null, 25 * 60_000, 0)).toBe(25 * 60_000);
  });
});
