'use client';

import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui';

interface HabitsWidgetsSectionProps {
  className?: string;
}

export function HabitsWidgetsSection({ className = '' }: HabitsWidgetsSectionProps) {
  const router = useRouter();

  return (
    <section
      aria-label="Habit tracking widgets"
      className={`relative overflow-hidden bg-bg-app ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[clamp(18%,28vw,34%)] top-[clamp(1rem,3vw,1.75rem)] aspect-[1955/499] w-[min(140vw,122rem)] [mask-image:linear-gradient(to_right,black_25%,transparent_78%)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- Figma-exported SVG */}
        <img
          src="/images/marketing/habits-grid-bg.svg"
          alt=""
          className="block size-full object-cover"
        />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-md py-xl md:px-lg md:py-[clamp(2.5rem,7vw,5rem)] lg:px-xl">
        <div className="mx-auto flex w-full max-w-[min(100%,clamp(20rem,67vw,53.9375rem))] flex-col gap-sm md:gap-[clamp(0.5rem,1.5vw,0.875rem)]">
          <div className="flex min-w-0 flex-col gap-xs md:gap-[clamp(0.375rem,1vw,0.4375rem)]">
            <div className="flex flex-col">
              <span
                aria-hidden="true"
                className="-mb-xs font-display text-display-section leading-none text-text-primary md:-mb-[clamp(0.375rem,1.2vw,0.625rem)] md:text-[clamp(3.25rem,7.5vw,6.25rem)]"
              >
                05
              </span>
              <h2 className="text-heading-lg font-bold leading-tight text-text-primary md:text-[clamp(1.375rem,2.2vw,2rem)]">
                So Many Useful Widgets
              </h2>
            </div>
            <p className="max-w-[min(100%,24.4375rem)] text-body-lg-mono text-text-primary">
              Set habits on a daily or weekly rhythm that fits your life.
            </p>
          </div>

          <div className="relative aspect-[1299/491] w-full min-w-0">
            {/* eslint-disable-next-line @next/next/no-img-element -- Figma-exported PNG */}
            <img
              src="/images/marketing/habits-widgets-showcase.png"
              alt="HaaBeet habit widgets — daily check-off cards and streak history grid"
              className="absolute inset-0 size-full object-contain"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="flex justify-center pt-md md:pt-[clamp(0.75rem,2vw,1.5rem)]">
            <Button
              type="button"
              size="lg"
              variant="primary"
              onClick={() => router.push('/signup')}
            >
              Create A Habit
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
