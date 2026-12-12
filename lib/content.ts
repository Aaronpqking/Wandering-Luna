import { imageAlt } from './image-alt';
import type { Locale } from './routes';
export type { Locale } from './routes';

export type LocationInfo = {
  slug: string;
  name: string;
  blurb: string;
};

export type PracticeCategory = {
  slug: string;
  label: string;
  sublabel: string;
  image: string;
  alt: string;
};

export type SiteContent = {
  languageName: string;
  navigation: {
    schedule: string;
    gatherings: string;
    retreats: string;
    locations: string;
    about: string;
    contact: string;
    book: string;
    menu: string;
    close: string;
  };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroSupport: string;
    heroDetail: string;
    heroCta: string;
    heroCtaSecondary: string;
    heroScroll: string;
    practiceEyebrow: string;
    practiceTitle: string;
    practiceIntro: string;
    privateInquiry: string;
    scheduleEyebrow: string;
    scheduleTitle: string;
    scheduleIntro: string;
    schedulePlaceholder: string;
    scheduleCta: string;
    locationsEyebrow: string;
    locationsTitle: string;
    locationsIntro: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutBody: string;
    aboutCta: string;
    gatheringsEyebrow: string;
    gatheringsTitle: string;
    gatheringsBody: string;
    gatheringsCta: string;
    retreatsEyebrow: string;
    retreatsTitle: string;
    retreatsBody: string;
    retreatsCta: string;
    socialEyebrow: string;
    socialTitle: string;
    socialBody: string;
    socialPostTitle: string;
    socialPostLink: string;
    socialCta: string;
    finalEyebrow: string;
    finalTitle: string;
    finalBody: string;
    finalCta: string;
    finalCtaSecondary: string;
    athNote: string;
  };
  locations: LocationInfo[];
  practices: PracticeCategory[];
  footer: {
    note: string;
    links: string;
    follow: string;
    rights: string;
  };
};

export const en: SiteContent = {
  languageName: 'English',
  navigation: {
    schedule: 'Schedule', gatherings: 'Events', retreats: 'Retreats', locations: 'Locations', about: 'About', contact: 'Contact', book: 'Book a class', menu: 'Open menu', close: 'Close menu',
  },
  home: {
    heroEyebrow: 'Wandering Luna',
    heroTitle: 'Yoga & community in Puerto Rico',
    heroSupport: 'Rooted in nature. Connected through practice.',
    heroDetail: 'Join a beach yoga class or community event. Ask Nicole about Reiki and private sessions.',
    heroCta: 'View the Schedule',
    heroCtaSecondary: 'Explore events',
    heroScroll: 'Scroll to explore',
    practiceEyebrow: 'What we practice',
    practiceTitle: 'Find your way to practice.',
    practiceIntro: 'Feel the ground beneath your feet. Listen to the waves between breaths. These small moments are a way back to the present.',
    privateInquiry: 'Ask about Reiki, private yoga or a private group session',
    scheduleEyebrow: 'Find your next practice',
    scheduleTitle: 'Weekly yoga in eastern Puerto Rico.',
    scheduleIntro: 'Explore where we practice and how to join a class.',
    schedulePlaceholder: 'Online reservations are coming soon. For now, reach out to Nicole on Instagram.',
    scheduleCta: 'View full schedule',
    locationsEyebrow: 'Practice across the coast',
    locationsTitle: 'Three places to practice.',
    locationsIntro: 'Classes and gatherings happen across the eastern shore of Puerto Rico. Each location has its own rhythm.',
    aboutEyebrow: 'Meet Nicole',
    aboutTitle: 'The person behind the practice.',
    aboutBody: 'Nicole brings people together through yoga and intentional gatherings. On the beach in Luquillo, the sound of the waves offers a place to rest your attention.',
    aboutCta: 'Read more',
    gatheringsEyebrow: 'Events & gatherings',
    gatheringsTitle: 'Come together beyond the mat.',
    gatheringsBody: 'Meet your neighbors at a moon circle, return for weekly yoga or bring Nicole an idea for a community workshop.',
    gatheringsCta: 'Explore events and gatherings',
    retreatsEyebrow: 'Retreats',
    retreatsTitle: 'Step away. Come closer.',
    retreatsBody: 'Restorative experiences designed around presence, landscape and community. A chance to step out of daily rhythm and return to something quieter.',
    retreatsCta: 'Learn more',
    socialEyebrow: 'Stay close',
    socialTitle: 'Follow the journey.',
    socialBody: 'Moments of practice, place and community. Stay close to Wandering Luna on Instagram.',
    socialPostTitle: 'A moment from Wandering Luna on Instagram',
    socialPostLink: 'View this post on Instagram',
    socialCta: 'Follow on Instagram',
    finalEyebrow: 'Find your practice',
    finalTitle: 'How would you like to practice?',
    finalBody: 'Explore weekly yoga and events, or ask Nicole about Reiki, private yoga and sessions for your group.',
    finalCta: 'View Schedule',
    finalCtaSecondary: 'Contact Nicole',
    athNote: 'ATH M\u00f3vil accepted for select classes and gatherings.',
  },
  // BUSINESS_FACT_REQUIRED: exact venues, access, environment and operating details.
  locations: [
    { slug: 'luquillo', name: 'Luquillo', blurb: 'Beach yoga where El Yunque meets the ocean.' },
    { slug: 'palmas-del-mar', name: 'Palmas del Mar', blurb: 'Yoga and gatherings in Palmas del Mar, Humacao.' },
    { slug: 'naguabo', name: 'Naguabo', blurb: 'Yoga and gatherings in Naguabo on the eastern coast of Puerto Rico.' },
  ],
  practices: [
    { slug: 'schedule', label: 'Weekly Yoga', sublabel: 'Move. Breathe. Return.', image: '/photos/practice-yoga.webp', alt: imageAlt['practice-yoga'].en },
    { slug: 'gatherings', label: 'Events & gatherings', sublabel: 'Moon circles and community events.', image: '/photos/practice-gatherings.webp', alt: imageAlt['practice-gatherings'].en },
    { slug: 'retreats', label: 'Retreats', sublabel: 'Space to step away and reconnect.', image: '/photos/practice-retreats.webp', alt: imageAlt['practice-retreats'].en },
  ],
  footer: { note: 'Yoga, wellness and community events in eastern Puerto Rico.', links: 'Explore', follow: 'Stay close', rights: '\u00a9 Wandering Luna. Made with intention.' },
};

export const es: SiteContent = {
  languageName: 'Espa\u00f1ol',
  navigation: {
    schedule: 'Horario', gatherings: 'Eventos', retreats: 'Retiros', locations: 'Lugares', about: 'Sobre Nicole', contact: 'Contacto', book: 'Reserva una clase', menu: 'Abrir men\u00fa', close: 'Cerrar men\u00fa',
  },
  home: {
    heroEyebrow: 'Wandering Luna',
    heroTitle: 'Yoga y comunidad en Puerto Rico',
    heroSupport: 'Con los pies en la tierra, en conexión con la naturaleza.',
    heroDetail: 'Participa en una clase de yoga en la playa o un evento comunitario. Pregúntale a Nicole por el Reiki y las sesiones privadas.',
    heroCta: 'Ver el horario',
    heroCtaSecondary: 'Ver eventos',
    heroScroll: 'Desliza para explorar',
    practiceEyebrow: 'Lo que practicamos',
    practiceTitle: 'Encuentra tu manera de practicar.',
    practiceIntro: 'Siente la tierra bajo los pies. Escucha las olas entre una respiración y otra. Son pequeños momentos que te traen de vuelta al presente.',
    privateInquiry: 'Consulta sobre Reiki, yoga privado o una sesión para tu grupo',
    scheduleEyebrow: 'Encuentra tu pr\u00f3xima pr\u00e1ctica',
    scheduleTitle: 'Yoga semanal en el este de Puerto Rico.',
    scheduleIntro: 'Conoce los lugares donde practicamos y cómo unirte a una clase.',
    schedulePlaceholder: 'Pronto podrás reservar en línea. Por ahora, escríbele a Nicole por Instagram.',
    scheduleCta: 'Ver horario completo',
    locationsEyebrow: 'Practica por la costa',
    locationsTitle: 'Tres lugares para practicar.',
    locationsIntro: 'Las clases y los encuentros se dan por la costa este de Puerto Rico. Cada lugar tiene su propio ritmo.',
    aboutEyebrow: 'Conoce a Nicole',
    aboutTitle: 'La persona detr\u00e1s de la pr\u00e1ctica.',
    aboutBody: 'Nicole reúne a la comunidad a través del yoga y los encuentros con intención. En la playa de Luquillo, el vaivén de las olas te invita a hacer una pausa y volver a tu respiración.',
    aboutCta: 'Leer m\u00e1s',
    gatheringsEyebrow: 'Eventos y encuentros',
    gatheringsTitle: 'Nos encontramos más allá del mat.',
    gatheringsBody: 'Conoce a otras personas en un círculo de luna, vuelve al yoga semanal o propón un taller comunitario con Nicole.',
    gatheringsCta: 'Explora eventos y encuentros',
    retreatsEyebrow: 'Retiros',
    retreatsTitle: 'Al\u00e9jate. Ac\u00e9rcate.',
    retreatsBody: 'Experiencias restaurativas dise\u00f1adas alrededor de la presencia, el paisaje y la comunidad. Una oportunidad para salir del ritmo diario y volver a algo m\u00e1s tranquilo.',
    retreatsCta: 'Saber m\u00e1s',
    socialEyebrow: 'Mantente cerca',
    socialTitle: 'Sigue el camino.',
    socialBody: 'Momentos de práctica, lugares y comunidad. Sigue de cerca a Wandering Luna en Instagram.',
    socialPostTitle: 'Un momento de Wandering Luna en Instagram',
    socialPostLink: 'Ver esta publicación en Instagram',
    socialCta: 'Seguir en Instagram',
    finalEyebrow: 'Encuentra tu pr\u00e1ctica',
    finalTitle: '¿Cómo te gustaría practicar?',
    finalBody: 'Explora el yoga semanal y los eventos, o pregúntale a Nicole por el Reiki, el yoga privado y las sesiones para tu grupo.',
    finalCta: 'Ver horario',
    finalCtaSecondary: 'Contactar a Nicole',
    athNote: 'ATH M\u00f3vil disponible para clases y encuentros seleccionados.',
  },
  // BUSINESS_FACT_REQUIRED: exact venues, access, environment and operating details.
  locations: [
    { slug: 'luquillo', name: 'Luquillo', blurb: 'Yoga en la playa donde El Yunque se encuentra con el mar.' },
    { slug: 'palmas-del-mar', name: 'Palmas del Mar', blurb: 'Yoga y encuentros en Palmas del Mar, Humacao.' },
    { slug: 'naguabo', name: 'Naguabo', blurb: 'Yoga y encuentros en Naguabo, en la costa este de Puerto Rico.' },
  ],
  practices: [
    { slug: 'schedule', label: 'Yoga semanal', sublabel: 'Mu\u00e9vete. Respira. Regresa.', image: '/photos/practice-yoga.webp', alt: imageAlt['practice-yoga'].es },
    { slug: 'gatherings', label: 'Eventos y encuentros', sublabel: 'Círculos de luna y eventos comunitarios.', image: '/photos/practice-gatherings.webp', alt: imageAlt['practice-gatherings'].es },
    { slug: 'retreats', label: 'Retiros', sublabel: 'Espacio para alejarte y reconectar.', image: '/photos/practice-retreats.webp', alt: imageAlt['practice-retreats'].es },
  ],
  footer: { note: 'Yoga, bienestar y eventos comunitarios en el este de Puerto Rico.', links: 'Explora', follow: 'Mantente cerca', rights: '\u00a9 Wandering Luna. Hecho con intenci\u00f3n.' },
};

export const contentByLocale: Record<Locale, SiteContent> = { en, es };
