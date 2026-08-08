'use client';

import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Settings2,
  SkipForward,
} from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui';

import { usePomodoroClock } from '../hooks/usePomodoroClock';
import { formatCountdown } from '../lib/pomodoro';
import { PHASE_LABELS } from '../types';

import { PomodoroRing } from './PomodoroRing';
import { PomodoroSettingsPanel } from './PomodoroSettingsPanel';

interface PomodoroTimerProps {
  variant?: 'widget' | 'fullscreen';
  onToggleFullscreen?: () => void;
  isFullscreen?: boolean;
}

export function PomodoroTimer({
  variant = 'widget',
  onToggleFullscreen,
  isFullscreen = false,
}: PomodoroTimerProps) {
  const {
    phase,
    status,
    remainingMs,
    progress,
    completedFocusSessions,
    totalFocusCompleted,
    settings,
    start,
    pause,
    reset,
    skip,
    updateSettings,
  } = usePomodoroClock();

  const [settingsOpen, setSettingsOpen] = useState(false);
  const isFullscreenVariant = variant === 'fullscreen';
  const time = formatCountdown(remainingMs);
  const phaseLabel = PHASE_LABELS[phase];
  const sessionSlots = Array.from(
    { length: settings.sessionsUntilLongBreak },
    (_, index) => index < completedFocusSessions,
  );

  return (
    <div
      className={`flex w-full flex-col ${
        isFullscreenVariant
          ? 'mx-auto max-w-lg items-center gap-lg px-md py-lg md:gap-xl'
          : 'gap-md'
      }`}
    >
      <div className="flex w-full items-start justify-between gap-sm">
        <div className="min-w-0">
          <h2
            className={
              isFullscreenVariant
                ? 'text-heading-xl text-text-primary'
                : 'text-heading-md text-text-primary'
            }
          >
            Focus timer
          </h2>
          <p className="mt-1 text-body-sm text-text-secondary">
            {totalFocusCompleted === 0
              ? 'Pomodoro rhythm for deep work'
              : `${totalFocusCompleted} focus session${totalFocusCompleted === 1 ? '' : 's'} completed`}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setSettingsOpen((open) => !open)}
            aria-label={settingsOpen ? 'Hide timer settings' : 'Show timer settings'}
            aria-expanded={settingsOpen}
            className="inline-flex size-11 items-center justify-center rounded-sm text-text-secondary transition-base hover:bg-bg-app hover:text-text-primary focus-ring md:size-9"
          >
            <Settings2 aria-hidden="true" className="size-5" />
          </button>
          {onToggleFullscreen && (
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Exit full screen' : 'Open full screen'}
              className="inline-flex size-11 items-center justify-center rounded-sm text-text-secondary transition-base hover:bg-bg-app hover:text-text-primary focus-ring md:size-9"
            >
              {isFullscreen ? (
                <Minimize2 aria-hidden="true" className="size-5" />
              ) : (
                <Maximize2 aria-hidden="true" className="size-5" />
              )}
            </button>
          )}
        </div>
      </div>

      <PomodoroRing
        progress={progress}
        phase={phase}
        label={phaseLabel}
        time={time}
        size={isFullscreenVariant ? 'lg' : 'md'}
      />

      <div
        className="flex items-center justify-center gap-sm"
        aria-label={`${completedFocusSessions} of ${settings.sessionsUntilLongBreak} focus sessions in this cycle`}
      >
        {sessionSlots.map((filled, index) => (
          <span
            key={index}
            className={`size-2.5 rounded-full transition-base ${
              filled ? 'bg-brand-primary' : 'bg-border-hairline'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>

      <div className="flex w-full flex-wrap items-center justify-center gap-sm">
        {status === 'running' ? (
          <Button type="button" onClick={pause} aria-label="Pause timer">
            <Pause aria-hidden="true" className="size-4" />
            Pause
          </Button>
        ) : (
          <Button type="button" onClick={start} aria-label="Start timer">
            <Play aria-hidden="true" className="size-4" />
            {status === 'paused' ? 'Resume' : 'Start'}
          </Button>
        )}
        <Button
          type="button"
          variant="secondary"
          onClick={reset}
          aria-label="Reset timer"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          Reset
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={skip}
          aria-label="Skip to next phase"
        >
          <SkipForward aria-hidden="true" className="size-4" />
          Skip
        </Button>
      </div>

      {settingsOpen && (
        <div className="w-full">
          <PomodoroSettingsPanel settings={settings} onChange={updateSettings} />
        </div>
      )}
    </div>
  );
}
