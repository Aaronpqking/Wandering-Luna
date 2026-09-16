'use client';

import Script from 'next/script';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { acuityEmbedScript, bookingCopy, onlineBookingCopy, type BookingMode } from '@/lib/acuity';
import { trackOnlineEvent } from '@/lib/analytics';
import { social } from '@/lib/site-config';
import type { Locale } from '@/lib/routes';

const subscribeToHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function AcuityEmbed({ url, locale, bookingMode = 'general' }: { url: string; locale: Locale; bookingMode?: BookingMode }) {
  const copy = { ...bookingCopy[locale], ...(bookingMode === 'online-classes' ? onlineBookingCopy[locale] : {}) };
  const [status, setStatus] = useState<'loading' | 'loaded' | 'unavailable'>('loading');
  // Mount the online iframe after hydration so even a cached load is observed.
  // The server-rendered direct link remains usable without JavaScript.
  const hydrated = useSyncExternalStore(subscribeToHydration, clientSnapshot, serverSnapshot);
  const frameRef = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    let timer: number | undefined;
    const start = () => { timer = window.setTimeout(() => setStatus(current => current === 'loading' ? 'unavailable' : current), 15000); };
    // A lazy online iframe should not time out while the reader is above booking.
    if (bookingMode === 'online-classes' && frameRef.current && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) { start(); observer.disconnect(); }
      }, { rootMargin: '400px' });
      observer.observe(frameRef.current);
      return () => { observer.disconnect(); window.clearTimeout(timer); };
    }
    start();
    return () => window.clearTimeout(timer);
  }, [bookingMode, hydrated]);
  return <div className="min-w-0 py-8">
    <div className="mb-6 px-5">
      <h2 className="font-display text-4xl text-forest">{copy.title}</h2>
      <p className="mt-4 leading-7 text-charcoal/75">{copy.intro}</p>
      <a href={url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center font-semibold text-forest underline underline-offset-4">{copy.direct}</a>
      <a href={social.instagram.url} className="ml-5 inline-flex min-h-11 items-center text-forest underline">Instagram</a>
      <p role="status" className="mt-3 text-sm leading-6 text-charcoal/75">{status === 'loading' ? copy.loading : status === 'unavailable' ? copy.unavailable : null}</p>
    </div>
    {bookingMode === 'general' || hydrated ? <iframe ref={frameRef} src={url} title={copy.frameTitle} width="100%" height="800" frameBorder="0" allow="payment"
      className="block w-full border-0 bg-white" loading={bookingMode === 'online-classes' ? 'lazy' : 'eager'} onLoad={() => { setStatus('loaded'); if (bookingMode === 'online-classes') trackOnlineEvent('online_classes_booking_loaded', { language: locale, source: 'online-classes', cta_location: 'booking' }); }} onError={() => setStatus('unavailable')} /> : <div className="min-h-[800px]" aria-hidden="true" />}
    {(bookingMode === 'general' || hydrated) && <Script id="acuity-embed" src={acuityEmbedScript} strategy="afterInteractive" onError={() => setStatus('unavailable')} />}
  </div>;
}
