'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

import { ProductCard, type ProductCardProps } from '@/components/ui/ProductCard';
import { ReviewPagination } from '@/components/ui/ReviewPagination';

const DEFAULT_PRODUCTS: ProductCardProps[] = [
  {
    title: 'Weekly Planning Notebook: Gold Bouquet',
    imageSrc: '/images/marketing/product-notebook-gold-bouquet.png',
    originalPrice: '25.5$',
    salePrice: '15$',
  },
  {
    title: 'Daily Focus Journal: Sage Green',
    imageSrc: '/images/marketing/product-notebook-gold-bouquet.png',
    originalPrice: '22$',
    salePrice: '14$',
  },
  {
    title: 'Habit Tracker Pad: Warm Sand',
    imageSrc: '/images/marketing/product-notebook-gold-bouquet.png',
    originalPrice: '18$',
    salePrice: '12$',
  },
  {
    title: 'Monthly Planner: Midnight Blue',
    imageSrc: '/images/marketing/product-notebook-gold-bouquet.png',
    originalPrice: '28$',
    salePrice: '18$',
  },
  {
    title: 'Sticky Notes Bundle: Coral',
    imageSrc: '/images/marketing/product-notebook-gold-bouquet.png',
    originalPrice: '12$',
    salePrice: '8$',
  },
  {
    title: 'Desk Calendar: Minimal',
    imageSrc: '/images/marketing/product-notebook-gold-bouquet.png',
    originalPrice: '20$',
    salePrice: '13$',
  },
];

function getItemsPerPage(width: number) {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

function ProductCarouselNavButton({
  direction,
  onClick,
  label,
  disabled,
}: {
  direction: 'prev' | 'next';
  onClick: () => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="hidden shrink-0 items-center justify-center self-center transition-base focus-ring enabled:hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40 sm:inline-flex"
    >
      <span
        className={`relative size-[clamp(3rem,5.375vw,5.375rem)] ${direction === 'next' ? 'scale-x-[-1]' : ''}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- Figma-exported SVG */}
        <img
          src="/images/marketing/product-nav-arrow.svg"
          alt=""
          className="absolute inset-0 size-full"
        />
      </span>
    </button>
  );
}

interface ProductsSectionProps {
  className?: string;
  products?: ProductCardProps[];
  onBuyProduct?: (product: ProductCardProps, index: number) => void;
}

export function ProductsSection({
  className = '',
  products = DEFAULT_PRODUCTS,
  onBuyProduct,
}: ProductsSectionProps) {
  const [activePage, setActivePage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);

  useEffect(() => {
    const updateItemsPerPage = () => {
      setItemsPerPage(getItemsPerPage(window.innerWidth));
    };

    updateItemsPerPage();
    window.addEventListener('resize', updateItemsPerPage);
    return () => window.removeEventListener('resize', updateItemsPerPage);
  }, []);

  const pageCount = useMemo(
    () => Math.max(1, Math.ceil(products.length / itemsPerPage)),
    [products.length, itemsPerPage],
  );

  useEffect(() => {
    setActivePage((current) => Math.min(current, pageCount - 1));
  }, [pageCount]);

  const goToPage = useCallback(
    (page: number) => {
      if (pageCount === 0) return;
      const nextPage = ((page % pageCount) + pageCount) % pageCount;
      setActivePage(nextPage);
    },
    [pageCount],
  );

  const goPrev = useCallback(() => goToPage(activePage - 1), [activePage, goToPage]);
  const goNext = useCallback(() => goToPage(activePage + 1), [activePage, goToPage]);

  const visibleProducts = useMemo(() => {
    const start = activePage * itemsPerPage;
    return products.slice(start, start + itemsPerPage);
  }, [activePage, itemsPerPage, products]);

  if (products.length === 0) {
    return null;
  }

  return (
    <section aria-label="Offline productivity products" className={`bg-bg-app ${className}`}>
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-[clamp(1.5rem,2.2vw,2.1875rem)] px-md pb-[clamp(2.5rem,7vw,5rem)] pt-[clamp(2rem,2.8vw,2.8125rem)] md:px-lg lg:px-xl">
        <header className="text-center capitalize">
          <p className="font-mono text-[clamp(1.125rem,1.5vw,1.5rem)] font-normal leading-normal text-accent-coral">
            Boost Your Productivity
          </p>
          <p className="font-mono text-[clamp(1.625rem,2.125vw,2.125rem)] font-bold leading-normal text-accent-coral">
            Offline
          </p>
        </header>

        <div className="flex w-full min-w-0 items-stretch justify-center gap-[clamp(0.375rem,0.56vw,0.5625rem)]">
          <ProductCarouselNavButton
            direction="prev"
            onClick={goPrev}
            label="Previous products"
            disabled={pageCount <= 1}
          />

          <div
            className="flex min-w-0 w-full flex-1 items-stretch gap-[clamp(0.75rem,2.5vw,2.5rem)]"
            aria-live="polite"
          >
            {visibleProducts.map((product, index) => {
              const globalIndex = activePage * itemsPerPage + index;
              return (
                <ProductCard
                  key={`${product.title}-${globalIndex}`}
                  {...product}
                  className="h-full min-w-0 flex-1"
                  onBuy={() => onBuyProduct?.(product, globalIndex)}
                />
              );
            })}
          </div>

          <ProductCarouselNavButton
            direction="next"
            onClick={goNext}
            label="Next products"
            disabled={pageCount <= 1}
          />
        </div>

        <ReviewPagination
          count={pageCount}
          activeIndex={activePage}
          onSelect={goToPage}
          aria-label="Choose a product page"
        />
      </div>
    </section>
  );
}
