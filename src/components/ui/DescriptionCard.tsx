interface DescriptionCardProps {
  number: string;
  title: string;
  description: string;
  className?: string;
}

export function DescriptionCard({
  number,
  title,
  description,
  className = '',
}: DescriptionCardProps) {
  return (
    <article
      className={`flex min-h-[clamp(10rem,18vw,12.125rem)] min-w-0 flex-col gap-[0.4375rem] border-2 border-text-primary bg-brand-primary-soft px-md py-lg shadow-[5px_5px_0_0_var(--accent-amber)] sm:px-lg sm:py-xl ${className}`}
    >
      <span
        aria-hidden="true"
        className="font-display text-[clamp(2rem,4.5vw,3.375rem)] leading-none text-text-primary"
      >
        {number}
      </span>
      <h3 className="text-[clamp(1rem,1.25vw,1.25rem)] font-semibold leading-tight text-black">
        {title}
      </h3>
      <p className="text-body-sm-mono text-text-primary">{description}</p>
    </article>
  );
}
