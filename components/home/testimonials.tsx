import type { Locale } from '@/lib/routes';
import { reviewHeading, testimonialsFor } from '@/lib/testimonials';
import { SectionHeader } from '@/components/section-header';

export function Testimonials({ locale }: { locale: Locale }) {
  const entries = testimonialsFor(process.env.VERCEL_ENV, process.env.NODE_ENV);
  if (!entries.length) return null;

  return (
    <section data-nosnippet="" id="community" className="bg-sage/30 px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeader {...reviewHeading[locale]} />
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {entries.map(({ attribution, quote, experience }) => (
            <figure key={attribution} className="flex flex-col border-t border-forest/30 pt-6">
              <blockquote className="grow font-display text-2xl leading-snug text-forest lg:text-3xl">
                “{quote[locale]}”
              </blockquote>
              <figcaption className="mt-7 text-sm text-forest">
                <span className="font-semibold">{attribution}</span>
                <span className="mt-1 block">{experience[locale]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
