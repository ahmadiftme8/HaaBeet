'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';

import { PomodoroTimer } from './PomodoroTimer';

const EXIT_MS = 320;

interface PomodoroFullscreenProps {
  open: boolean;
  onClose: () => void;
}

export function PomodoroFullscreen({ open, onClose }: PomodoroFullscreenProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    setVisible(false);
    const timer = window.setTimeout(() => setMounted(false), EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!mounted || !visible) return;

    const dialog = dialogRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    dialog?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [mounted, visible, onClose]);

  if (!mounted || typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      tabIndex={-1}
      className={`fixed inset-0 z-[60] overflow-y-auto bg-bg-app outline-none transition-slow ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <span id={titleId} className="absolute -left-[9999px] h-px w-px overflow-hidden">
        Focus timer full screen
      </span>
      <div
        className={`flex min-h-dvh items-center justify-center transition-slow ${
          visible ? 'translate-y-0 scale-100' : 'translate-y-2 scale-[0.98]'
        }`}
      >
        <PomodoroTimer
          variant="fullscreen"
          isFullscreen
          onToggleFullscreen={onClose}
        />
      </div>
    </div>,
    document.body,
  );
}
