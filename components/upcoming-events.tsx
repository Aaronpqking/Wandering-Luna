'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { schedulerUrl } from '@/lib/acuity';
import { eventBookingUrl, upcomingEvents } from '@/lib/events';
import type { Locale } from '@/lib/routes';

export function UpcomingEvents({ locale }: { locale: Locale }) {
  // Static pages may outlive the event. Only show dated cards after checking the clock.
  const [visible, setVisible] = useState<ReturnType<typeof upcomingEvents>>([]);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function refresh() {
      clearTimeout(timer);
      const now = Date.now();
      const upcoming = upcomingEvents(now);
      setVisible(upcoming);
      if (upcoming.length) {
        const delay = Math.min(...upcoming.map(event => Date.parse(event.starts) - now));
        timer = setTimeout(refresh, Math.min(delay, 86400000));
      }
    }
    refresh();
    window.addEventListener('pageshow', refresh);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('pageshow', refresh);
    };
  }, []);

  if (!visible.length) return null;
  const en = locale === 'en';
  const date = new Intl.DateTimeFormat(en ? 'en-US' : 'es-PR', {
    timeZone: 'America/Puerto_Rico', dateStyle: 'full', timeStyle: 'short',
  });
  return <div className="my-8 grid gap-6 xl:grid-cols-2">
    {visible.map(event => {
      const href = eventBookingUrl(schedulerUrl, event.appointmentType);
      return <article key={event.starts} className="grid items-center gap-6 rounded-2xl bg-soft-white p-5 sm:grid-cols-[2fr_3fr] sm:p-7">
        <a href={event.flyer} className="mx-auto max-w-64">
          <Image src={event.flyer} width={event.width} height={event.height} quality={85}
            sizes="256px" className="rounded-lg"
            alt={en ? 'Open full flyer for ' + event.title : 'Ver anuncio completo de ' + event.title} />
        </a>
        <div>
          <h3 className="font-display text-3xl text-forest">{event.title}</h3>
          <time dateTime={event.starts} className="mt-3 block text-sm font-semibold text-forest">{date.format(Date.parse(event.starts))} AST</time>
          <p className="mt-1 text-sm">{event.location} · ${event.price}</p>
          <p className="mt-4 text-sm leading-6">{event.description[locale]}</p>
          <p className="mt-2 text-sm text-charcoal/80">{event.note[locale]}</p>
          {href && <a href={href} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-forest px-5 py-3 text-sm font-semibold text-ivory hover:bg-night">
            {en ? 'Check availability' : 'Ver disponibilidad'}<span className="sr-only"> · {event.title}</span>
          </a>}
        </div>
      </article>;
    })}
  </div>;
}
