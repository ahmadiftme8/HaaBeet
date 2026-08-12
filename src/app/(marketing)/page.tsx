'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BrandImageSection } from '@/components/layout/BrandImageSection';
import { HabitsWidgetsSection } from '@/components/layout/HabitsWidgetsSection';
import { ProductsSection } from '@/components/layout/ProductsSection';
import { ReviewsSection } from '@/components/layout/ReviewsSection';
import { Hero } from '@/components/layout/Hero';
import { WidgetsSection } from '@/components/layout/WidgetsSection';
import { Button } from '@/components/ui';

const navLinkClass =
  'inline-flex min-h-11 items-center rounded-sm px-sm text-body-sm text-text-secondary transition-base hover:text-text-primary focus-ring';

export default function Home() {
  const router = useRouter();

  return (
    <>
      <main>
        <Hero />

        <BrandImageSection />

        <WidgetsSection />

        <HabitsWidgetsSection />

        <ReviewsSection />

        <ProductsSection />

        {/* CTA band */}
        <section className="bg-bg-inverse px-4 py-xl md:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-heading-lg text-text-inverse">
              Ready to start your streak?
            </h2>
            <p className="mx-auto mt-sm max-w-xl text-body-sm text-text-inverse/80 md:text-body-md">
              Create your first habit in seconds. No credit card, no clutter —
              just a cleaner way to build routines.
            </p>
            <Button
              type="button"
              variant="secondary"
              className="mt-lg border-border-hairline bg-bg-surface text-text-primary transition-base hover:bg-bg-app hover:brightness-100 md:mt-xl"
              onClick={() => router.push('/signup')}
            >
              Create free account
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-border-hairline bg-bg-surface px-4 py-lg md:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-sm text-body-sm text-text-secondary sm:flex-row">
          <p>&copy; {new Date().getFullYear()} HaaBeet</p>
          <div className="flex items-center gap-md">
            <Link href="/login" className={`${navLinkClass} min-h-0 px-0 py-0 text-body-sm`}>
              Log in
            </Link>
            <Link href="/signup" className={`${navLinkClass} min-h-0 px-0 py-0 text-body-sm`}>
              Sign up
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
