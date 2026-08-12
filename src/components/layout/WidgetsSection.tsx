interface WidgetsSectionProps {
  className?: string;
}

export function WidgetsSection({ className = '' }: WidgetsSectionProps) {
  return (
    <section
      aria-label="Useful widgets"
      className={`relative overflow-hidden bg-brand-primary-soft ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[6%] -top-[35%] aspect-square w-[min(92vw,62rem)] [mask-image:linear-gradient(to_right,black_20%,transparent_72%)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- Figma-exported SVG */}
        <img
          src="/images/marketing/grid-pattern.svg"
          alt=""
          className="block size-full object-cover"
        />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-md py-[clamp(2.5rem,7vw,5rem)] md:px-lg lg:px-xl">
        <div className="grid min-w-0 grid-cols-1 items-center gap-lg md:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] md:gap-xl lg:gap-2xl">
          <div className="min-w-0 w-full">
            <div className="relative mx-auto aspect-[702/392] w-full max-w-[min(100%,clamp(20rem,52vw,43.875rem))] md:mx-0">
              {/* eslint-disable-next-line @next/next/no-img-element -- Figma-exported PNG */}
              <img
                src="/images/marketing/widgets-showcase.png"
                alt="HaaBeet widgets — music player, calendar, and focus timer"
                className="absolute inset-0 size-full object-contain object-left"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-xs md:-mt-[clamp(0.75rem,2.5vw,3.5rem)] lg:gap-sm">
            <span
              aria-hidden="true"
              className="font-display text-[clamp(3.25rem,7.5vw,6.25rem)] leading-none text-text-primary"
            >
              04
            </span>
            <h2 className="text-[clamp(1.375rem,2.2vw,2rem)] font-bold leading-tight text-text-primary">
              So Many Useful Widgets
            </h2>
            <p className="max-w-[min(100%,24rem)] text-body-lg-mono text-text-primary">
              Set habits on a daily or weekly rhythm that fits your life.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
