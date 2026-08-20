'use client';

import { useRouter } from 'next/navigation';

import { DescriptionSection } from '@/components/layout/DescriptionSection';
import { Button } from '@/components/ui';

function CornerMarker({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute z-10 size-md border border-text-primary bg-bg-app ${className}`}
    />
  );
}

function HeroLogo() {
  return (
    <div className="mx-auto flex w-[52%] min-w-0 max-w-xs flex-col items-center gap-xs md:w-[58%] md:max-w-sm">
      {/* eslint-disable-next-line @next/next/no-img-element -- Figma-exported SVG */}
      <img
        src="/images/hero/logo-character.svg"
        alt=""
        className="block w-[68%] max-w-full"
        aria-hidden="true"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- Figma-exported SVG */}
      <img
        src="/images/hero/logo-wordmark.svg"
        alt="HaaBeet"
        className="block w-full max-w-full"
      />
    </div>
  );
}

export function Hero() {
  const router = useRouter();

  return (
    <>
      <section className="flex justify-center px-md py-lg md:py-xl">
        <div className="relative w-full max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-[56rem] 2xl:max-w-[64rem]">
          <div className="relative z-0 mx-auto flex w-[75%] min-w-0 min-[400px]:w-[350px] min-h-[min(65dvh,480px)] flex-col justify-center border border-dashed border-text-primary bg-accent-teal px-md py-lg md:min-h-0 md:w-full md:px-lg md:py-xl">
            <div className="-mt-xl mb-md flex justify-center md:-mt-2xl md:mb-lg">
              <HeroLogo />
            </div>

            <div className="mx-auto flex w-full max-w-prose flex-col items-center gap-md text-center">
              <div className="flex flex-col gap-xs md:gap-sm">
                <h1 className="text-heading-md text-text-primary md:text-heading-lg">
                  Build habits that stick
                </h1>
                <p className="text-body-sm-mono text-text-primary md:text-body-lg-mono">
                  HaaBeet is a simple habit tracker that helps you build routines,
                  keep your streaks alive, and stay consistent .
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-sm">
                <Button
                  type="button"
                  size="lg"
                  variant="primary"
                  onClick={() => router.push('/login')}
                >
                  Log In
                </Button>
                <Button
                  type="button"
                  size="lg"
                  variant="accent"
                  onClick={() => router.push('/signup')}
                >
                  Sign Up
                </Button>
              </div>
            </div>

            <CornerMarker className="left-0 top-0 -translate-x-1/2 -translate-y-1/2" />
            <CornerMarker className="right-0 top-0 translate-x-1/2 -translate-y-1/2" />
            <CornerMarker className="bottom-0 left-0 -translate-x-1/2 translate-y-1/2" />
            <CornerMarker className="bottom-0 right-0 translate-x-1/2 translate-y-1/2" />
          </div>
        </div>
      </section>

      <div className="flex flex-col items-center px-md pt-md md:pt-lg">
        {/* eslint-disable-next-line @next/next/no-img-element -- Figma-exported SVG */}
        <img
          src="/images/hero/pinhead-pipe.svg"
          alt=""
          aria-hidden="true"
          className="aspect-square size-[75px] md:h-auto md:w-[14%] md:min-w-0 md:max-w-20"
        />

        <DescriptionSection className="mt-md w-full max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-[56rem] 2xl:max-w-[64rem] md:mt-xl" />
      </div>
    </>
  );
}
