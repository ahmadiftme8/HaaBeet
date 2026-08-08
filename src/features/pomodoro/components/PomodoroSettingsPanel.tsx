'use client';

import { Input } from '@/components/ui';

import type { PomodoroSettings } from '../types';

interface PomodoroSettingsPanelProps {
  settings: PomodoroSettings;
  onChange: (patch: Partial<PomodoroSettings>) => void;
}

function MinuteField({
  id,
  label,
  value,
  onChange,
  min = 1,
  max = 90,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1">
      <span className="text-body-sm text-text-secondary">{label}</span>
      <Input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full"
      />
    </label>
  );
}

export function PomodoroSettingsPanel({
  settings,
  onChange,
}: PomodoroSettingsPanelProps) {
  return (
    <div className="space-y-md rounded-sm border border-border-hairline bg-bg-app/60 p-md">
      <div className="grid grid-cols-2 gap-sm md:grid-cols-4">
        <MinuteField
          id="pomodoro-focus"
          label="Focus (min)"
          value={settings.focusMinutes}
          onChange={(focusMinutes) => onChange({ focusMinutes })}
        />
        <MinuteField
          id="pomodoro-short"
          label="Short break"
          value={settings.shortBreakMinutes}
          onChange={(shortBreakMinutes) => onChange({ shortBreakMinutes })}
        />
        <MinuteField
          id="pomodoro-long"
          label="Long break"
          value={settings.longBreakMinutes}
          onChange={(longBreakMinutes) => onChange({ longBreakMinutes })}
        />
        <MinuteField
          id="pomodoro-sessions"
          label="Sessions / cycle"
          value={settings.sessionsUntilLongBreak}
          min={1}
          max={12}
          onChange={(sessionsUntilLongBreak) => onChange({ sessionsUntilLongBreak })}
        />
      </div>

      <div className="flex flex-wrap gap-md">
        <label className="inline-flex items-center gap-sm text-body-sm text-text-primary">
          <input
            type="checkbox"
            checked={settings.autoStartNext}
            onChange={(event) => onChange({ autoStartNext: event.target.checked })}
            className="size-4 accent-[var(--brand-primary)]"
          />
          Auto-start next
        </label>
        <label className="inline-flex items-center gap-sm text-body-sm text-text-primary">
          <input
            type="checkbox"
            checked={settings.soundEnabled}
            onChange={(event) => onChange({ soundEnabled: event.target.checked })}
            className="size-4 accent-[var(--brand-primary)]"
          />
          Sound
        </label>
      </div>
    </div>
  );
}
