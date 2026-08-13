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
      className={`grid min-w-0 grid-cols-[auto_1fr] items-start gap-x-sm gap-y-[0.4375rem] border-2 border-text-primary bg-brand-primary-soft px-sm py-sm shadow-[5px_5px_0_0_var(--accent-amber)] md:flex md:min-h-[clamp(10rem,18vw,12.125rem)] md:flex-col md:gap-[0.4375rem] md:px-lg md:py-xl ${className}`}
    >
      <span
        aria-hidden="true"
        className="self-center font-mono text-label-lg leading-none text-text-primary md:self-start md:font-display md:text-[clamp(2rem,4.5vw,3.375rem)] md:font-normal"
      >
        {number}
      </span>
      <h3 className="self-center text-body-lg font-semibold leading-tight text-black md:self-start md:text-[clamp(1rem,1.25vw,1.25rem)]">
        {title}
      </h3>
      <p className="col-start-2 text-body-sm-mono text-text-primary md:col-start-auto">
        {description}
      </p>
    </article>
  );
}
