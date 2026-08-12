export type MarketingNavItem = {
  label: string;
  href: string;
  /** Icon paths under /icons/navbar — active variant optional for stateful glyphs. */
  icon: string;
  iconActive?: string;
  matchPath: string;
};

export const marketingNavItems: MarketingNavItem[] = [
  {
    label: 'HOME',
    href: '/',
    icon: '/icons/navbar/home-inactive.svg',
    iconActive: '/icons/navbar/home-active.svg',
    matchPath: '/',
  },
  {
    label: 'ABOUT',
    href: '/about',
    icon: '/icons/navbar/about.svg',
    matchPath: '/about',
  },
  {
    label: 'BLOG',
    href: '/blog',
    icon: '/icons/navbar/blog.svg',
    matchPath: '/blog',
  },
  {
    label: 'CONTACT',
    href: '/contact',
    icon: '/icons/navbar/contact.svg',
    matchPath: '/contact',
  },
  {
    label: 'LOG IN',
    href: '/login',
    icon: '/icons/navbar/login.svg',
    matchPath: '/login',
  },
];

export function isMarketingNavItemActive(
  pathname: string,
  item: MarketingNavItem,
): boolean {
  if (item.matchPath === '/') {
    return pathname === '/';
  }
  return pathname === item.matchPath || pathname.startsWith(`${item.matchPath}/`);
}
