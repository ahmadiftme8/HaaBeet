export interface ReviewCardProps {
  name: string;
  role: string;
  quote: string;
  avatarSrc: string;
  avatarAlt?: string;
  className?: string;
}

const cornerClass =
  'pointer-events-none absolute size-[clamp(0.6875rem,0.94vw,0.9375rem)] border border-text-primary bg-bg-app';

export function ReviewCard({
  name,
  role,
  quote,
  avatarSrc,
  avatarAlt = '',
  className = '',
}: ReviewCardProps) {
  return (
    <article
      className={`relative min-w-0 border border-dashed border-text-primary bg-bg-surface px-[clamp(0.75rem,1vw,1rem)] py-[clamp(1rem,1.3vw,1.3125rem)] ${className}`}
    >
      <span aria-hidden="true" className={`${cornerClass} -left-2 -top-2`} />
      <span aria-hidden="true" className={`${cornerClass} -right-2 -top-2`} />
      <span aria-hidden="true" className={`${cornerClass} -bottom-2 -left-2`} />
      <span aria-hidden="true" className={`${cornerClass} -bottom-2 -right-2`} />

      <div className="flex min-w-0 flex-col items-stretch gap-[clamp(1rem,1.625vw,1.625rem)] sm:flex-row sm:items-start">
        <div className="flex min-w-0 shrink-0 items-start gap-[clamp(0.75rem,1vw,1rem)] sm:w-[min(100%,clamp(10rem,18vw,14rem))]">
          <div className="relative size-[clamp(2.75rem,3.34vw,3.336875rem)] shrink-0 overflow-hidden rounded-full border-2 border-[#dbdbdb]">
            {/* eslint-disable-next-line @next/next/no-img-element -- review avatar from props */}
            <img
              src={avatarSrc}
              alt={avatarAlt || name}
              className="absolute inset-0 size-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="flex min-w-0 flex-col gap-[clamp(0.125rem,0.4vw,0.25rem)] pt-[clamp(0.125rem,0.35vw,0.3125rem)]">
            <p className="text-[clamp(1rem,1.25vw,1.25rem)] font-bold leading-tight text-brand-primary">
              {name}
            </p>
            <p className="text-body-lg leading-tight text-brand-primary">{role}</p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="hidden w-px shrink-0 self-stretch bg-text-secondary sm:block sm:min-h-[clamp(2.5rem,3.4vw,3.4375rem)] sm:w-px"
        />

        <div
          aria-hidden="true"
          className="h-px w-full shrink-0 bg-text-secondary sm:hidden"
        />

        <blockquote className="min-w-0 flex-1 text-body-lg-mono leading-normal text-text-primary">
          {quote}
        </blockquote>
      </div>
    </article>
  );
}
