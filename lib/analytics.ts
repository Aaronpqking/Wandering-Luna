import type { Locale } from './routes';

export type OnlineEvent = 'online_classes_page_view' | 'online_classes_home_cta_click' | 'online_classes_booking_cta_click' | 'online_classes_booking_loaded';
export type OnlineEventContext = { language: Locale; source: 'home' | 'online-classes'; cta_location: 'page' | 'home' | 'hero' | 'final' | 'booking' };

/** Provider-neutral, in-memory event boundary. No tracking provider or storage is installed. */
export function trackOnlineEvent(name: OnlineEvent, context: OnlineEventContext) {
  if (typeof window === 'undefined') return;
  // Explicitly project only non-personal fields; never include URLs or query strings.
  window.dispatchEvent(new CustomEvent('wandering-luna:analytics', {
    detail: { name, language: context.language, source: context.source, cta_location: context.cta_location },
  }));
}
