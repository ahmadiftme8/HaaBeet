import { Button } from './Button';

export interface ProductCardProps {
  title: string;
  imageSrc: string;
  imageAlt?: string;
  originalPrice: string;
  salePrice: string;
  onBuy?: () => void;
  className?: string;
}

export function ProductCard({
  title,
  imageSrc,
  imageAlt = '',
  originalPrice,
  salePrice,
  onBuy,
  className = '',
}: ProductCardProps) {
  return (
    <article
      className={`flex h-full min-w-0 flex-col items-stretch gap-xs border border-dashed border-text-primary bg-bg-frosted px-[clamp(0.5rem,0.625vw,0.625rem)] pb-[clamp(0.25rem,0.31vw,0.3125rem)] pt-[clamp(0.5rem,0.625vw,0.625rem)] shadow-[0_4px_4px_rgba(0,0,0,0.25)] ${className}`}
    >
      <div className="w-full min-w-0 shrink-0 overflow-hidden">
        <div className="relative aspect-[4/3] w-full">
          {/* eslint-disable-next-line @next/next/no-img-element -- product image from props */}
          <img
            src={imageSrc}
            alt={imageAlt || title}
            className="absolute inset-0 size-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-[clamp(1rem,1.25vw,1.25rem)]">
        <h3 className="line-clamp-2 min-h-[2.5em] text-body-sm leading-normal text-text-primary">
          {title}
        </h3>

        <div className="mt-auto flex items-end justify-between gap-sm">
          <div className="flex flex-col capitalize">
            <span className="text-body-sm leading-normal text-brand-primary line-through">
              {originalPrice}
            </span>
            <span className="text-[clamp(1rem,1.25vw,1.25rem)] font-bold leading-normal text-accent-coral">
              {salePrice}
            </span>
          </div>

          <Button
            type="button"
            variant="accent"
            size="sm"
            onClick={onBuy}
            className="min-h-0 shrink-0 rounded-xs px-sm py-xs text-body-lg font-semibold uppercase"
          >
            Buy
          </Button>
        </div>
      </div>
    </article>
  );
}
