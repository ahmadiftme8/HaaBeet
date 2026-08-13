import Link from 'next/link';
import { Fragment } from 'react';

import { footerNavItems } from '@/components/layout/footer-nav-items';

function FooterSeparator() {
  return (
    <span
      aria-hidden="true"
      className="h-[9px] w-px shrink-0 rounded-full bg-text-primary"
    />
  );
}

export function Footer() {
  return (
    <footer className="bg-bg-app px-md pb-xl pt-2xl md:pb-[clamp(2.5rem,6vw,4rem)] md:pt-[clamp(4rem,10vw,8.4375rem)]">
      <div className="mx-auto flex w-full max-w-[749px] flex-col items-center">
        <Link
          href="/"
          aria-label="HaaBeet home"
          className="block w-full max-w-[min(100%,25.125rem)] transition-base focus-ring md:max-w-[min(100%,749px)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- Figma-exported brand wordmark */}
          <img
            src="/images/marketing/footer-logo.svg"
            alt=""
            width={749}
            height={170}
            className="block h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </Link>

        <nav
          aria-label="Footer"
          className="mt-lg flex max-w-full flex-wrap items-center justify-center gap-x-xs gap-y-sm font-mono text-body-sm-mono md:mt-[clamp(2.5rem,5vw,4.5rem)] md:gap-x-[clamp(1.25rem,3vw,2.625rem)] md:text-body-lg-mono"
        >
          {footerNavItems.map((item, index) => (
            <Fragment key={item.href}>
              {index > 0 ? <FooterSeparator /> : null}
              <Link
                href={item.href}
                className="whitespace-nowrap text-text-primary transition-base hover:text-brand-primary focus-ring"
              >
                {item.label}
              </Link>
            </Fragment>
          ))}
        </nav>

        <p className="mt-2xl text-center text-body-sm text-brand-primary md:mt-[clamp(3rem,12vw,13.4375rem)]">
          All Rights Reserved For the Creator Of @HaaBeet 2026
        </p>
      </div>
    </footer>
  );
}
