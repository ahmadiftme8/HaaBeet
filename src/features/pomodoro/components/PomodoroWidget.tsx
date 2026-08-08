'use client';

import { useEffect, useState } from 'react';

import { Card } from '@/components/ui';

import { PomodoroFullscreen } from './PomodoroFullscreen';
import { PomodoroTimer } from './PomodoroTimer';

export function PomodoroWidget() {
  const [fullscreen, setFullscreen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return (
    <>
      <Card className="flex min-h-[22rem] flex-col" padding="lg">
        {hydrated ? (
          <PomodoroTimer
            variant="widget"
            isFullscreen={false}
            onToggleFullscreen={() => setFullscreen(true)}
          />
        ) : (
          <div className="flex flex-1 flex-col justify-center gap-md" aria-hidden="true">
            <div className="mx-auto size-52 animate-pulse rounded-full bg-border-hairline/70" />
            <div className="mx-auto h-11 w-40 animate-pulse rounded-full bg-border-hairline/70" />
          </div>
        )}
      </Card>

      {hydrated && (
        <PomodoroFullscreen
          open={fullscreen}
          onClose={() => setFullscreen(false)}
        />
      )}
    </>
  );
}
