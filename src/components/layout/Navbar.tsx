'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  isMarketingNavItemActive,
  marketingNavItems,
  type MarketingNavItem,
} from '@/components/layout/marketing-nav-items';

function NavIcon({ src }: { src: string }) {
  return (
    <span className="relative size-[17px] shrink-0 overflow-clip">
      {/* eslint-disable-next-line @next/next/no-img-element -- Figma-exported SVG glyphs */}
      <img src={src} alt="" className="block size-full" aria-hidden="true" />
    </span>
  );
}

function NavbarItem({
  item,
  isActive,
  isLast,
}: {
  item: MarketingNavItem;
  isActive: boolean;
  isLast: boolean;
}) {
  const iconSrc =
    isActive && item.iconActive ? item.iconActive : item.icon;

  return (
    <Link
      href={item.href}
      aria-current={isActive ? 'page' : undefined}
      className={`flex h-[41px] shrink-0 items-center justify-center gap-[4px] border-2 border-text-secondary px-[11px] font-mono transition-base focus-ring ${
        isLast ? '' : '-mr-0.5'
      } ${
        isActive
          ? 'bg-accent-coral text-brand-primary-soft'
          : 'bg-accent-teal text-text-primary hover:brightness-[0.98]'
      }`}
    >
      <NavIcon src={iconSrc} />
      <span
        className={`whitespace-nowrap text-body-lg-mono ${isActive ? 'font-bold' : 'font-normal'}`}
      >
        {item.label}
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex w-full justify-center bg-bg-app pt-[59px]">
        <nav
          aria-label="Main"
          className="flex items-center justify-center border-b-2 border-text-secondary"
        >
          {marketingNavItems.map((item, index) => (
            <NavbarItem
              key={item.label}
              item={item}
              isActive={isMarketingNavItemActive(pathname, item)}
              isLast={index === marketingNavItems.length - 1}
            />
          ))}
        </nav>
      </header>
      {/* Offset fixed header: pt-[59px] + nav h-[41px] */}
      <div aria-hidden="true" className="h-[100px] shrink-0" />
    </>
  );
}
