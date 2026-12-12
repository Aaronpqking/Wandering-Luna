import type { Locale } from './routes';

type Localized = Record<Locale, string>;
type Testimonial = {
  attribution: string;
  experience: Localized;
  quote: Localized;
};

export const reviewHeading = {
  en: { eyebrow: 'Community', title: 'Words from our community.' },
  es: { eyebrow: 'Comunidad', title: 'Voces de nuestra comunidad.' },
};

// BUSINESS_FACT_REQUIRED: publish only permissioned quotes, translations and display names.
const approved: readonly Testimonial[] = [];

// Fictional layout samples for staging, with no attribution to a review platform.
const samples: readonly Testimonial[] = [
  {
    attribution: 'Mar L.',
    experience: { en: 'Beach yoga', es: 'Yoga en la playa' },
    quote: {
      en: 'I kept losing my balance in the sand. Nicole told me to look out at the horizon. That’s the part I still remember.',
      es: 'Perdía el equilibrio en la arena y Nicole me dijo que mirara al horizonte. Eso es lo que todavía recuerdo.',
    },
  },
  {
    attribution: 'Ana R.',
    experience: { en: 'Community gathering', es: 'Encuentro comunitario' },
    quote: {
      en: 'I came on my own. By the time we packed up the blankets, I had plans to meet two people for coffee.',
      es: 'Llegué sola. Cuando recogimos las mantas, ya había quedado con dos personas para tomar café.',
    },
  },
  {
    attribution: 'Sol M.',
    experience: { en: 'Weekly yoga', es: 'Yoga semanal' },
    quote: {
      en: 'Some weeks I move through the whole class. Other weeks I spend a little longer resting. I like that I can do both.',
      es: 'Hay semanas en que hago la clase completa y otras en que descanso un poquito más. Me gusta poder hacer las dos cosas.',
    },
  },
];

export function testimonialsFor(vercelEnv: string | undefined, nodeEnv: string | undefined, reviews = approved) {
  const preview = vercelEnv === 'preview' || (!vercelEnv && nodeEnv === 'development');
  return preview && !reviews.length ? samples : reviews;
}
