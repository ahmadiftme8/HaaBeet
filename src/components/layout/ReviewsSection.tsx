'use client';

import { useCallback, useRef, useState } from 'react';

import { ReviewCard, type ReviewCardProps } from '@/components/ui/ReviewCard';
import { ReviewPagination } from '@/components/ui/ReviewPagination';

const REVIEWS: ReviewCardProps[] = [
  {
    name: 'Fateme Ahmadi',
    role: 'A Designer And',
    quote:
      'Set habits on a daily or weekly rhythm that fits your life. Set habits on a daily or weekly rhythm that fits your life.',
    avatarSrc: '/images/marketing/review-avatar-placeholder.png',
  },
  {
    name: 'Alex Rivera',
    role: 'Product Manager',
    quote:
      'HaaBeet keeps my routines visible without the noise. The widgets make it easy to stay consistent every week.',
    avatarSrc: '/images/marketing/review-avatar-placeholder.png',
  },
  {
    name: 'Sam Chen',
    role: 'Software Engineer',
    quote:
      'I finally have one calm place for habits and focus. Simple, thoughtful, and actually pleasant to open every day.',
    avatarSrc: '/images/marketing/review-avatar-placeholder.png',
  },
  {
    name: 'Jordan Lee',
    role: 'Creative Director',
    quote:
      'The rhythm-based planning fits how I work. It feels designed for real life, not just another checklist app.',
    avatarSrc: '/images/marketing/review-avatar-placeholder.png',
  },
  {
    name: 'Morgan Blake',
    role: 'Founder',
    quote:
      'Our team uses HaaBeet to build shared accountability. Clean UI, flexible widgets, and zero clutter.',
    avatarSrc: '/images/marketing/review-avatar-placeholder.png',
  },
];

/* 9px inset = 15px corner square overhang (8px) + 1px border, so overflow-x does not clip ticks */
const scrollerClassName =
  'flex w-full snap-x snap-mandatory gap-[-1px] overflow-x-auto overscroll-x-contain scroll-px-[9px] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-[9px] px-[9px] py-[9px]';

interface ReviewsSectionProps {
  className?: string;
  reviews?: ReviewCardProps[];
}

function ReviewNavButton({
  direction,
  onClick,
  label,
}: {
  direction: 'prev' | 'next';
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="hidden shrink-0 items-center justify-center transition-base focus-ring hover:opacity-80 md:inline-flex"
    >
      <span
        className={`relative size-[clamp(3rem,5.375vw,5.375rem)] ${direction === 'next' ? 'scale-x-[-1]' : ''}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- Figma-exported SVG */}
        <img
          src="/images/marketing/review-nav-arrow.svg"
          alt=""
          className="absolute inset-0 size-full"
        />
      </span>
    </button>
  );
}

export function ReviewsSection({
  className = '',
  reviews = REVIEWS,
}: ReviewsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const reviewCount = reviews.length;
  const activeReview = reviews[activeIndex];

  const goTo = useCallback(
    (index: number) => {
      if (reviewCount === 0) return;
      const nextIndex = ((index % reviewCount) + reviewCount) % reviewCount;
      setActiveIndex(nextIndex);
    },
    [reviewCount],
  );

  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  const scrollToIndex = useCallback(
    (index: number) => {
      goTo(index);
      const scroller = scrollerRef.current;
      const card = scroller?.children[index] as HTMLElement | undefined;
      card?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    },
    [goTo],
  );

  const handleScrollerScroll = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const start = scroller.scrollLeft;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(scroller.children).forEach((child, index) => {
      const el = child as HTMLElement;
      const distance = Math.abs(el.offsetLeft - start);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  }, []);

  if (!activeReview) {
    return null;
  }

  return (
    <section
      aria-label="Customer reviews"
      className={`bg-bg-app ${className}`}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-lg px-md pb-xl pt-lg md:gap-[clamp(1.5rem,2.2vw,2.1875rem)] md:px-lg md:pb-[clamp(2.5rem,7vw,5rem)] md:pt-[clamp(2rem,2.8vw,2.8125rem)] lg:px-xl">
        <header className="text-center capitalize">
          <p className="font-mono text-heading-md font-normal leading-normal text-brand-primary md:text-[clamp(1.125rem,1.5vw,1.5rem)]">
            What People Says About
          </p>
          <p className="font-mono text-heading-md font-bold leading-normal text-brand-primary md:text-[clamp(1.625rem,2.125vw,2.125rem)]">
            HaaBeet
          </p>
        </header>

        <div className={`${scrollerClassName} md:hidden`} ref={scrollerRef} onScroll={handleScrollerScroll}>
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className="relative shrink-0 snap-start"
              style={{ zIndex: reviewCount - index }}
            >
              <ReviewCard
                {...review}
                className="w-[min(363px,calc(100vw-3rem))] overflow-visible"
              />
            </div>
          ))}
        </div>

        <div className="hidden w-full min-w-0 items-center justify-center gap-[clamp(0.375rem,0.56vw,0.5625rem)] md:flex">
          <ReviewNavButton direction="prev" onClick={goPrev} label="Previous review" />

          <div className="min-w-0 w-full max-w-[min(100%,clamp(18rem,52vw,45rem))]">
            <ReviewCard {...activeReview} />
          </div>

          <ReviewNavButton direction="next" onClick={goNext} label="Next review" />
        </div>

        <div className="md:hidden">
          <ReviewPagination
            count={reviewCount}
            activeIndex={activeIndex}
            onSelect={scrollToIndex}
            aria-label="Choose a review"
          />
        </div>
        <div className="hidden md:block">
          <ReviewPagination
            count={reviewCount}
            activeIndex={activeIndex}
            onSelect={goTo}
            aria-label="Choose a review"
          />
        </div>
      </div>
    </section>
  );
}
