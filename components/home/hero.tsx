import { imageAlt } from '@/lib/image-alt';
import Link from 'next/link';
import Image from 'next/image';
import type { Locale, SiteContent } from '@/lib/content';
import { localizedPath } from '@/lib/routes';

export function HomeHero({ locale, copy }: { locale: Locale; copy: SiteContent }) {
  const h = copy.home;
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-night" aria-label="Hero">
      <div className="absolute inset-0">
        <Image
          src="/photos/practice-gatherings.webp"
          alt={imageAlt['practice-gatherings'][locale]}
          fill
          quality={85}
          preload
          sizes="100vw"
          className="object-cover object-[50%_55%] md:object-[50%_40%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent md:bg-gradient-to-r md:from-black/75 md:via-black/30" />
      </div>
      <div className="relative flex min-h-[100svh] flex-col justify-end px-5 pt-[46svh] pb-24 md:pt-32 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="mx-auto w-full max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">{h.heroEyebrow}</p>
          <h1 className="mt-5 max-w-3xl text-balance font-display text-5xl leading-[0.98] tracking-[-0.055em] text-ivory sm:text-6xl lg:text-7xl">
            {h.heroTitle}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-ivory/80 sm:text-lg">
            {h.heroSupport}
          </p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-ivory/90">
            {h.heroDetail}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-9">
            <Link
              href={localizedPath(locale, 'schedule')}
              className="rounded-full bg-sage px-3 py-4 text-[0.65rem] font-semibold uppercase tracking-wider sm:px-6 sm:text-xs sm:tracking-[0.18em] text-forest transition-transform hover:-translate-y-0.5"
            >
              {h.heroCta}
            </Link>
            <Link
              href={localizedPath(locale, 'gatherings')}
              className="rounded-full border border-ivory/40 px-3 py-4 text-[0.65rem] font-semibold uppercase tracking-wider sm:px-6 sm:text-xs sm:tracking-[0.18em] text-ivory transition-colors hover:bg-ivory/10"
            >
              {h.heroCtaSecondary}
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-12 hidden w-full md:block max-w-7xl">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.3em] text-ivory/80">
            {h.heroScroll}
          </p>
        </div>
      </div>
    </section>
  );
}
