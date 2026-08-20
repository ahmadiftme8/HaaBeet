interface BrandImageSectionProps {
  className?: string;
}

export function BrandImageSection({ className = '' }: BrandImageSectionProps) {
  return (
    <section
      aria-label="Product preview"
      className={`flex justify-center px-md pb-lg pt-lg md:pb-xl md:pt-[60px] ${className}`}
    >
      <div className="w-full max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-[56rem] 2xl:max-w-[64rem]">
        <div className="mx-auto flex w-full max-w-[350px] flex-col items-center justify-center rounded-md border border-dashed border-text-primary p-xs md:max-w-none md:p-md">
          <div className="relative aspect-[809/543] w-full overflow-hidden rounded-[14px] bg-bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element -- local brand asset */}
            <img
              src="/images/brand/hero-scene.png"
              alt="HaaBeet habit tracking in everyday life — drinking water and reading book streaks"
              className="absolute inset-0 size-full rounded-[inherit] object-cover object-[15%_center] md:object-left"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
