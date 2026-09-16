import { secondaryContent } from '@/lib/secondary-content';
import { localizedPath, type Locale } from '@/lib/routes';
import { SectionHeader } from '@/components/section-header';
import { OnlineClassesLink } from '@/components/online-classes-actions';

export function HomeOnlineClasses({ locale }: { locale: Locale }) {
  const copy = secondaryContent[locale].onlineClasses;
  return <section className="border-y border-forest/10 px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
    <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-[1.4fr_1fr] md:gap-16">
      <SectionHeader eyebrow={copy.eyebrow} title={copy.title} />
      <div><p className="mb-8 max-w-xl leading-8 text-charcoal/75">{copy.homeBody}</p>
        <OnlineClassesLink href={localizedPath(locale, 'online-classes')} label={copy.homeCta} locale={locale} location="home" />
      </div>
    </div>
  </section>;
}
