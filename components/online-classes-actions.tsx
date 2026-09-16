'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import type { Locale } from '@/lib/routes';
import { trackOnlineEvent, type OnlineEventContext } from '@/lib/analytics';

export function OnlinePageView({ locale }: { locale: Locale }) {
  const sent = useRef(false);
  useEffect(() => {
    if (!sent.current) {
      trackOnlineEvent('online_classes_page_view', { language: locale, source: 'online-classes', cta_location: 'page' });
      sent.current = true;
    }
  }, [locale]);
  return null;
}

export function OnlineClassesLink({ href, label, locale, location }: { href: string; label: string; locale: Locale; location: 'home' | 'hero' | 'final' }) {
  const context: OnlineEventContext = { language: locale, source: location === 'home' ? 'home' : 'online-classes', cta_location: location };
  return <Link href={href} className="inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-7 py-4 text-sm font-semibold text-ivory transition-colors hover:bg-night" onClick={() => {
    trackOnlineEvent(location === 'home' ? 'online_classes_home_cta_click' : 'online_classes_booking_cta_click', context);
    if (href === '#online-booking') document.getElementById('online-booking')?.focus({ preventScroll: true });
  }}>{label}</Link>;
}
