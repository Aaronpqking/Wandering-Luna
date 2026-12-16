import { parseSchedulerUrl } from './acuity.ts';

// Puerto Rico local times (AST). Remove booking links when the session begins.
export const events = [
  {
    title: 'Grounded Intentions',
    starts: '2026-12-20T16:00:00-04:00',
    location: 'Finca Don Chu, Naguabo',
    price: 44,
    appointmentType: '101291242',
    flyer: '/events/grounded-intentions.webp',
    width: 800, height: 1200,
    description: {
      en: 'Reflect on the past year with ceremonial cacao, sound healing and guided journaling in a gathering inspired by the winter solstice and the full moon.',
      es: 'Despide el año con cacao ceremonial, sonidos y escritura guiada en un encuentro inspirado en el solsticio de invierno y la luna llena.',
    },
    // BUSINESS_FACT_REQUIRED: confirm the end time before displaying a range.
    note: {
      en: 'Please confirm the end time with Nicole. The flyer and booking calendar differ.',
      es: 'Confirma la hora de salida con Nicole. El anuncio y el calendario indican horas distintas.',
    },
  },
  {
    title: 'Yoga & Paddle',
    starts: '2027-01-17T09:00:00-04:00',
    location: 'Luquillo',
    price: 55,
    appointmentType: '101291562',
    flyer: '/events/yoga-paddle.webp',
    width: 1080, height: 1350,
    description: {
      en: 'Spend an hour on a guided paddleboard tour with Sun Capital Paddlesports and an hour on land with gentle yoga and a sound bath.',
      es: 'Disfruta de una hora de recorrido guiado en tabla de remo con Sun Capital Paddlesports y una hora en tierra con yoga suave y un baño de sonido.',
    },
    note: { en: 'Ends at 11 AM', es: 'Termina a las 11 a. m.' },
  },
];

export function upcomingEvents(now: number) {
  return events.filter(event => Date.parse(event.starts) > now);
}

export function eventBookingUrl(scheduler: string | null, appointmentType: string) {
  if (!scheduler) return null;
  const url = new URL(scheduler);
  if (url.searchParams.get('owner') !== '40415346') return null;
  url.searchParams.set('appointmentType', appointmentType);
  return parseSchedulerUrl(url.href);
}
