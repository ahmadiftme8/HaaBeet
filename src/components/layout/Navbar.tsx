'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu } from 'lucide-react';
import { useState } from 'react';

import {
  isMarketingNavItemActive,
  marketingNavItems,
  type MarketingNavItem,
} from '@/components/layout/marketing-nav-items';
import { Button, Modal } from '@/components/ui';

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
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const loginItem = marketingNavItems.find((item) => item.href === '/login');

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-bg-app">
        <div className="flex items-center justify-between px-xl py-lg md:hidden">
          {loginItem ? (
            <Button
              type="button"
              size="lg"
              variant="accent"
              onClick={() => router.push(loginItem.href)}
            >
              {loginItem.label}
            </Button>
          ) : null}

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="marketing-mobile-menu"
            onClick={() => setMenuOpen(true)}
            className="inline-flex size-8 items-center justify-center text-text-primary transition-base focus-ring"
          >
            <Menu aria-hidden="true" className="size-8" />
          </button>
        </div>

        <div className="hidden w-full justify-center pt-[59px] md:flex">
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
        </div>
      </header>
      <div aria-hidden="true" className="h-20 shrink-0 md:h-[100px]" />

      <Modal
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        title="Menu"
      >
        <nav id="marketing-mobile-menu" aria-label="Main">
          <ul className="flex flex-col gap-sm">
            {marketingNavItems.map((item) => {
              const isActive = isMarketingNavItemActive(pathname, item);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-11 items-center px-sm text-body-lg-mono transition-base focus-ring ${
                      isActive
                        ? 'font-bold text-accent-coral'
                        : 'text-text-primary hover:text-brand-primary'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Modal>
    </>
  );
}
