interface BrandImageSectionProps {
  className?: string;
}

export function BrandImageSection({ className = '' }: BrandImageSectionProps) {
  return (
    <section
      aria-label="Product preview"
      className={`flex justify-center px-md pb-lg pt-md md:pb-xl md:pt-lg lg:px-lg ${className}`}
    >
      <div className="w-full max-w-[min(100%,clamp(20rem,85vw,53.5rem))] md:max-w-[min(100%,clamp(42rem,85vw,53.5rem))]">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-text-primary p-xs md:p-[clamp(var(--spacing-md),3vw,var(--spacing-lg))]">
          <div className="relative aspect-[809/543] w-full overflow-hidden rounded-md bg-bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element -- local brand asset */}
            <img
              src="/images/brand/hero-scene.png"
              alt="HaaBeet habit tracking in everyday life — drinking water and reading book streaks"
              className="absolute inset-0 size-full object-cover object-[15%_center] md:object-left"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
