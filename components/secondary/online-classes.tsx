import type { Locale } from '@/lib/routes';
import { secondaryContent } from '@/lib/secondary-content';
import { bookingConfig } from '@/lib/acuity';
import { social } from '@/lib/site-config';
import { AcuityEmbed } from '@/components/acuity-embed';
import { AcuityScheduler } from '@/components/acuity-scheduler';
import { OnlineClassesLink, OnlinePageView } from '@/components/online-classes-actions';
import { PageHero, EditorialSection } from './editorial';

export function OnlineClassesPage({ locale }: { locale: Locale }) {
  const copy = secondaryContent[locale].onlineClasses;
  const url = bookingConfig['online-classes'].url;
  return <main>
    <OnlinePageView locale={locale} />
    <PageHero page={copy} />
    <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12"><OnlineClassesLink href="#online-booking" label={copy.heroCta} locale={locale} location="hero" /></div>
    <EditorialSection title={copy.value.title}><p className="max-w-3xl text-lg leading-8 text-charcoal/75">{copy.value.body}</p></EditorialSection>
    <div className="bg-soft-white"><EditorialSection title={copy.howTitle}>
      <ol className="grid gap-10 md:grid-cols-3">{copy.steps.map((step, index) => <li key={step.title} className="border-t border-forest/20 pt-6">
        <span aria-hidden="true" className="font-display text-2xl text-clay">0{index + 1}</span>
        <h3 className="mt-4 font-display text-3xl text-forest">{step.title}</h3><p className="mt-4 leading-7 text-charcoal/75">{step.body}</p>
      </li>)}</ol>
    </EditorialSection></div>
    <section id="online-booking" tabIndex={-1} aria-labelledby="online-booking-title" className="mx-auto max-w-7xl scroll-mt-8 px-5 py-16 focus-visible:outline-forest sm:px-8 sm:py-24 lg:px-12">
      <h2 id="online-booking-title" className="mb-8 font-display text-4xl text-forest sm:text-5xl">{copy.bookingTitle}</h2>
      {url ? <AcuityEmbed url={url} locale={locale} bookingMode="online-classes" /> : <AcuityScheduler title={copy.comingTitle} placeholder={copy.comingBody} ctaLabel={copy.instagram} ctaHref={social.instagram.url} />}
    </section>
    <div className="bg-soft-white"><EditorialSection title={copy.faqTitle}>
      <div className="max-w-3xl">{copy.faq.map(item => <details key={item.title} className="border-b border-forest/20 py-5">
        <summary className="min-h-11 cursor-pointer py-2 font-semibold text-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest">{item.title}</summary>
        <p className="pb-3 pt-4 leading-8 text-charcoal/75">{item.body}</p>
      </details>)}</div>
    </EditorialSection></div>
    <EditorialSection title={copy.finalTitle}><p className="mb-8 max-w-2xl leading-8 text-charcoal/75">{copy.finalBody}</p><OnlineClassesLink href="#online-booking" label={copy.finalCta} locale={locale} location="final" /></EditorialSection>
  </main>;
}
