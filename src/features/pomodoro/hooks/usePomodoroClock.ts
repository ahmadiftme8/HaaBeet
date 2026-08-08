'use client';

import { useEffect, useState } from 'react';

import {
  durationMsForPhase,
  remainingMsNow,
} from '../lib/pomodoro';
import { usePomodoroStore } from '../store/usePomodoroStore';

const TICK_MS = 250;

export function usePomodoroClock() {
  const phase = usePomodoroStore((s) => s.phase);
  const status = usePomodoroStore((s) => s.status);
  const endsAt = usePomodoroStore((s) => s.endsAt);
  const remainingMs = usePomodoroStore((s) => s.remainingMs);
  const completedFocusSessions = usePomodoroStore((s) => s.completedFocusSessions);
  const totalFocusCompleted = usePomodoroStore((s) => s.totalFocusCompleted);
  const settings = usePomodoroStore((s) => s.settings);
  const start = usePomodoroStore((s) => s.start);
  const pause = usePomodoroStore((s) => s.pause);
  const reset = usePomodoroStore((s) => s.reset);
  const skip = usePomodoroStore((s) => s.skip);
  const tick = usePomodoroStore((s) => s.tick);
  const updateSettings = usePomodoroStore((s) => s.updateSettings);

  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (status !== 'running') return;

    const id = window.setInterval(() => {
      const current = Date.now();
      setNow(current);
      tick(current);
    }, TICK_MS);

    return () => window.clearInterval(id);
  }, [status, tick]);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        const current = Date.now();
        setNow(current);
        tick(current);
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [tick]);

  const liveRemainingMs = remainingMsNow(status, endsAt, remainingMs, now);
  const totalMs = durationMsForPhase(phase, settings);
  const progress = totalMs <= 0 ? 0 : 1 - liveRemainingMs / totalMs;

  return {
    phase,
    status,
    remainingMs: liveRemainingMs,
    progress: Math.min(1, Math.max(0, progress)),
    completedFocusSessions,
    totalFocusCompleted,
    settings,
    start,
    pause,
    reset,
    skip,
    updateSettings,
  };
}
