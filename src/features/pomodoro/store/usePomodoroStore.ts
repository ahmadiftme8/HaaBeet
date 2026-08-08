'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { playPhaseChime } from '../lib/chime';
import {
  clampMinutes,
  durationMsForPhase,
  nextPhaseAfterComplete,
  remainingMsNow,
} from '../lib/pomodoro';
import {
  DEFAULT_POMODORO_SETTINGS,
  type PomodoroPhase,
  type PomodoroSettings,
  type PomodoroStatus,
} from '../types';

interface PomodoroState {
  phase: PomodoroPhase;
  status: PomodoroStatus;
  endsAt: number | null;
  remainingMs: number;
  completedFocusSessions: number;
  totalFocusCompleted: number;
  settings: PomodoroSettings;
  start: () => void;
  pause: () => void;
  reset: () => void;
  skip: () => void;
  tick: (now?: number) => void;
  updateSettings: (patch: Partial<PomodoroSettings>) => void;
}

function initialRemaining(settings: PomodoroSettings = DEFAULT_POMODORO_SETTINGS) {
  return durationMsForPhase('focus', settings);
}

function applyPhase(
  phase: PomodoroPhase,
  settings: PomodoroSettings,
  autoStart: boolean,
): Pick<PomodoroState, 'phase' | 'status' | 'endsAt' | 'remainingMs'> {
  const remainingMs = durationMsForPhase(phase, settings);

  if (autoStart) {
    return {
      phase,
      status: 'running',
      endsAt: Date.now() + remainingMs,
      remainingMs,
    };
  }

  return {
    phase,
    status: 'idle',
    endsAt: null,
    remainingMs,
  };
}

export const usePomodoroStore = create<PomodoroState>()(
  persist(
    (set, get) => ({
      phase: 'focus',
      status: 'idle',
      endsAt: null,
      remainingMs: initialRemaining(),
      completedFocusSessions: 0,
      totalFocusCompleted: 0,
      settings: DEFAULT_POMODORO_SETTINGS,

      start: () => {
        const state = get();
        if (state.status === 'running') return;

        const remaining = remainingMsNow(
          state.status,
          state.endsAt,
          state.remainingMs,
        );

        set({
          status: 'running',
          endsAt: Date.now() + Math.max(remaining, 0),
          remainingMs: Math.max(remaining, 0),
        });
      },

      pause: () => {
        const state = get();
        if (state.status !== 'running') return;

        const remaining = remainingMsNow(
          state.status,
          state.endsAt,
          state.remainingMs,
        );

        set({
          status: 'paused',
          endsAt: null,
          remainingMs: remaining,
        });
      },

      reset: () => {
        const { phase, settings } = get();
        set({
          status: 'idle',
          endsAt: null,
          remainingMs: durationMsForPhase(phase, settings),
        });
      },

      skip: () => {
        const state = get();
        const transition = nextPhaseAfterComplete(
          state.phase,
          state.completedFocusSessions,
          state.totalFocusCompleted,
          state.settings.sessionsUntilLongBreak,
        );

        set({
          ...applyPhase(transition.phase, state.settings, false),
          completedFocusSessions: transition.completedFocusSessions,
          totalFocusCompleted: transition.totalFocusCompleted,
        });
      },

      tick: (now = Date.now()) => {
        const state = get();
        if (state.status !== 'running' || state.endsAt == null) return;

        const remaining = Math.max(0, state.endsAt - now);
        if (remaining > 0) {
          if (Math.abs(remaining - state.remainingMs) >= 250) {
            set({ remainingMs: remaining });
          }
          return;
        }

        if (state.settings.soundEnabled) {
          void playPhaseChime();
        }

        const transition = nextPhaseAfterComplete(
          state.phase,
          state.completedFocusSessions,
          state.totalFocusCompleted,
          state.settings.sessionsUntilLongBreak,
        );

        set({
          ...applyPhase(
            transition.phase,
            state.settings,
            state.settings.autoStartNext,
          ),
          completedFocusSessions: transition.completedFocusSessions,
          totalFocusCompleted: transition.totalFocusCompleted,
        });
      },

      updateSettings: (patch) => {
        const state = get();
        const nextSettings: PomodoroSettings = {
          ...state.settings,
          ...patch,
          focusMinutes: clampMinutes(
            patch.focusMinutes ?? state.settings.focusMinutes,
          ),
          shortBreakMinutes: clampMinutes(
            patch.shortBreakMinutes ?? state.settings.shortBreakMinutes,
          ),
          longBreakMinutes: clampMinutes(
            patch.longBreakMinutes ?? state.settings.longBreakMinutes,
          ),
          sessionsUntilLongBreak: clampMinutes(
            patch.sessionsUntilLongBreak ?? state.settings.sessionsUntilLongBreak,
            1,
            12,
          ),
        };

        const remainingMs =
          state.status === 'idle'
            ? durationMsForPhase(state.phase, nextSettings)
            : remainingMsNow(state.status, state.endsAt, state.remainingMs);

        set({
          settings: nextSettings,
          remainingMs,
          endsAt:
            state.status === 'running' ? Date.now() + remainingMs : state.endsAt,
        });
      },
    }),
    {
      name: 'haabeet-pomodoro',
      partialize: (state) => ({
        phase: state.phase,
        status: state.status === 'running' ? 'paused' : state.status,
        endsAt: null,
        remainingMs:
          state.status === 'running'
            ? remainingMsNow(state.status, state.endsAt, state.remainingMs)
            : state.remainingMs,
        completedFocusSessions: state.completedFocusSessions,
        totalFocusCompleted: state.totalFocusCompleted,
        settings: state.settings,
      }),
    },
  ),
);
