interface ReviewPaginationProps {
  count: number;
  activeIndex: number;
  onSelect?: (index: number) => void;
  className?: string;
  'aria-label'?: string;
}

export function ReviewPagination({
  count,
  activeIndex,
  onSelect,
  className = '',
  'aria-label': ariaLabel = 'Review slides',
}: ReviewPaginationProps) {
  if (count <= 1) {
    return null;
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`flex items-center justify-center gap-[clamp(0.375rem,0.75vw,0.75rem)] ${className}`}
    >
      {Array.from({ length: count }, (_, index) => {
        const isActive = index === activeIndex;
        const sizeClass = isActive
          ? 'size-[clamp(0.875rem,1vw,1rem)]'
          : index === activeIndex - 1 || index === activeIndex + 1
            ? 'size-[clamp(0.4375rem,0.5vw,0.5rem)]'
            : 'size-[clamp(0.375rem,0.4375vw,0.4375rem)]';

        return (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`Review ${index + 1} of ${count}`}
            disabled={!onSelect}
            onClick={() => onSelect?.(index)}
            className={`rounded-full bg-text-secondary transition-base focus-ring disabled:cursor-default ${sizeClass} ${
              onSelect ? 'hover:opacity-80' : ''
            }`}
          />
        );
      })}
    </div>
  );
}
