import type { Metadata } from 'next';
import { localizedPath, resolveRoute, isIndexablePath, type Locale } from './routes';
import { secondaryMetadata } from './secondary-content';
import { SITE_URL, social } from './site-config';

export const metadataByLocale: Record<Locale, Metadata> = {
  en: { title: 'Yoga, Wellness & Events in Puerto Rico | Wandering Luna', description: 'Join Nicole for beach yoga in Luquillo, moon circles and events in eastern Puerto Rico. Ask about Reiki, private yoga and group celebrations.' },
  es: { title: 'Yoga, bienestar y eventos en Puerto Rico | Wandering Luna', description: 'Practica yoga con Nicole en la playa de Luquillo y descubre los círculos de luna y eventos del este de Puerto Rico. Consulta sobre Reiki y yoga privado en grupo.' },
};

export function localizedMetadata(locale: Locale, pathname = ''): Metadata {
  if (!resolveRoute(locale, pathname.split('/').filter(Boolean))) return {};
  const canonical = `${SITE_URL}${localizedPath(locale, pathname)}`;
  const semanticPath = localizedPath('en', pathname).split('/').slice(2).join('/');
  const meta = secondaryMetadata(locale, semanticPath) ?? metadataByLocale[locale];
  const title = meta.title ?? '';
  const description = meta.description ?? '';
  return {
    ...meta,
    robots: { index: isIndexablePath(semanticPath), follow: true },
    alternates: {
      canonical,
      languages: {
        en: `${SITE_URL}${localizedPath('en', pathname)}`,
        es: `${SITE_URL}${localizedPath('es', pathname)}`,
        'x-default': `${SITE_URL}/`,
      },
    },
    openGraph: { type: 'website', locale: locale === 'en' ? 'en_US' : 'es_PR', url: canonical, siteName: 'Wandering Luna', title, description },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export function OrganizationJsonLd({ locale }: { locale: Locale }) {
  const data = {
    '@context': 'https://schema.org', '@type': 'Organization', name: 'Wandering Luna',
    url: `${SITE_URL}${localizedPath(locale)}`, description: metadataByLocale[locale].description,
    sameAs: [social.instagram.url],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
