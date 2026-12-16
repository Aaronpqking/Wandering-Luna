import { schedulerUrl } from './acuity.ts';
import type { Locale, LocationSlug } from './routes';

export type PageSEO = { title: string; description: string };
export type EditorialCopy = { title: string; body: string };
export type PageIntro = { eyebrow: string; title: string; intro: string; seo: PageSEO };
export type VenueDetails = Partial<Record<'venue' | 'address' | 'directions' | 'parking' | 'whatToBring' | 'weatherNotes', string>>;
export type LocationContent = PageIntro & { name: string; summary: string; practice: EditorialCopy; details?: VenueDetails };
export type PublicPageKey = 'private-experiences' | 'gatherings' | 'retreats' | 'about' | 'contact';
export type OnlineClassesContent = PageIntro & {
  homeBody: string; homeCta: string; heroCta: string; value: EditorialCopy;
  howTitle: string; steps: readonly EditorialCopy[]; bookingTitle: string;
  comingTitle: string; comingBody: string; instagram: string;
  faqTitle: string; faq: readonly EditorialCopy[];
  finalTitle: string; finalBody: string; finalCta: string;
};
export type SecondaryContent = {
  'private-experiences': PageIntro & {
    soundBath: EditorialCopy;
    services: readonly (EditorialCopy & { photo: 'flower-cups' | 'seated' | 'beach-class' | 'social-group'; action: string; rate: string })[];
  };
  onlineClasses: OnlineClassesContent;
  gatherings: PageIntro & { introduction: EditorialCopy; meaningTitle: string; meaning: readonly EditorialCopy[]; community: EditorialCopy; retreatLink: string; upcoming: EditorialCopy };
  retreats: PageIntro & { introduction: EditorialCopy; philosophy: EditorialCopy; details: EditorialCopy; upcoming: EditorialCopy };
  about: PageIntro & { introduction: EditorialCopy; approachTitle: string; approach: readonly EditorialCopy[]; place: EditorialCopy };
  contact: PageIntro & { reachOut: EditorialCopy; topicsTitle: string; topics: readonly (EditorialCopy & { path: 'private-experiences' | 'schedule' | 'gatherings' | 'retreats'; label: string })[] };
  publicShared: { instagramLabel: string; contactLabel: string; channelLabels: Record<'email' | 'phone' | 'whatsapp', string> };
  schedule: PageIntro & { introduction: EditorialCopy; booking: EditorialCopy; stepsTitle: string; stepsIntro: string; steps: readonly EditorialCopy[] };
  locations: PageIntro & { sectionTitle: string; sectionIntro: string };
  places: Record<LocationSlug, LocationContent>;
  shared: {
    viewSchedule: string; exploreLocation: string; exploreLocations: string; allLocations: string;
    locationShortcuts: string; relatedLocations: string; instagram: string; bookingStatus: string;
    expectations: EditorialCopy; cta: EditorialCopy;
    detailLabels: Record<keyof VenueDetails, string>;
  };
};

// BUSINESS_FACT_REQUIRED: extend Nicole’s personal story, training, certifications
// and teaching history only after confirmation. No credential claims are published.
// BUSINESS_FACT_REQUIRED: event/retreat records need confirmed details before any
// dates, destinations, pricing, inclusions or detail routes can be introduced.
// BUSINESS_FACT_REQUIRED: confirm venues, addresses, directions, parking, what to
// bring and weather notes before populating optional details. Omitted data is not rendered.
// Existing business material names these three areas; no photograph is attributed
// to a specific venue or town without confirmation.
export const secondaryContent: Record<Locale, SecondaryContent> = {
  en: {
    onlineClasses: {
  "eyebrow": "Live online",
  "title": "Practice with Nicole from anywhere.",
  "intro": "Make space for movement, breath and connection, wherever you are. Live online yoga brings guided practice into your own space.",
  "seo": {
    "title": "Live Online Yoga Classes with Nicole | Wandering Luna",
    "description": "Explore live online yoga with Nicole. Learn how virtual classes work, what to bring and how to reserve through Wandering Luna when online booking opens."
  },
  "homeBody": "A new way to practice together, beyond the distance. Explore live online classes and workshops with Nicole.",
  "homeCta": "View Online Classes",
  "heroCta": "View upcoming classes",
  "value": {
    "title": "Your space. Our shared practice.",
    "body": "Join a guided practice from home or wherever you feel comfortable. Live instruction offers time to move, breathe and connect without traveling to an in-person class."
  },
  "howTitle": "How online classes work",
  "steps": [
    {
      "title": "Choose a class",
      "body": "Browse the online classes and workshops in the booking section. Review the session time, timezone and details before reserving."
    },
    {
      "title": "Reserve your place",
      "body": "Reserve through Acuity and follow the payment options shown for your class. Available booking options and policies are managed there."
    },
    {
      "title": "Join live",
      "body": "After your reservation is confirmed, check your confirmation and reminders for your private joining instructions."
    }
  ],
  "bookingTitle": "Upcoming online classes",
  "comingTitle": "Online classes are coming soon.",
  "comingBody": "Nicole is preparing a new way to practice together from wherever you are. Follow Wandering Luna on Instagram for updates.",
  "instagram": "Follow on Instagram",
  "faqTitle": "A few things to know",
  "faq": [
    {
      "title": "How do online classes work?",
      "body": "Choose and book a live class through the booking section. Joining instructions are sent after your reservation is confirmed."
    },
    {
      "title": "What do I need?",
      "body": "A device with internet access and enough space to comfortably participate. Check the class details for any other items to bring."
    },
    {
      "title": "Can I join from anywhere?",
      "body": "Yes. Online classes are designed to let you practice with Nicole regardless of location. Check the session timezone before booking."
    },
    {
      "title": "What if I need to cancel?",
      "body": "Review the cancellation and rescheduling policy shown when booking. Follow the instructions in your Acuity confirmation to manage your reservation."
    },
    {
      "title": "Will classes be recorded?",
      "body": "Recording availability may vary by class. Check the class details when booking; recordings are not guaranteed."
    }
  ],
  "finalTitle": "Make room for a little connection.",
  "finalBody": "Explore the next opportunity to practice together online.",
  "finalCta": "Explore online booking"
},
'private-experiences': {
    eyebrow: 'Eastern Puerto Rico',
    title: 'Private experiences',
    intro: 'Choose Reiki, individual yoga or a practice for two or more. Contact Nicole directly to agree on a date and place.',
    seo: {
      title: 'Private Yoga, Group Sessions & Reiki in Puerto Rico | Wandering Luna',
      description: 'Arrange Reiki at home or on the beach with Nicole. Explore individual, couples and private group yoga in eastern Puerto Rico.',
    },
    soundBath: { title: 'Sound baths · Coming soon', body: 'Settle in and listen as the sounds rise and fade. Follow Nicole on Instagram for news of the first standalone sessions.' },
    services: [
      {
        photo: 'flower-cups', title: 'Reiki', rate: '$90 · 75 minutes',
        body: 'Nicole comes to you, at home, on the beach or in another outdoor space you choose together. Take time to slow down and feel grounded as Nicole focuses on the seven chakras, from root to crown.',
        action: 'Arrange Reiki with Nicole',
      },
      {
        photo: 'social-group', title: 'Couples yoga', rate: '$111 per couple',
        body: 'Spend time together away from the usual routine. Nicole shapes the practice around both of you, with room to move, breathe and rest at your own pace.',
        action: 'Plan a session for two',
      },
      {
        photo: 'seated', title: 'One-on-one yoga', rate: 'Ask Nicole for pricing',
        body: 'Maybe you’re new to yoga, or there’s a pose you’d like to explore at your own pace. Tell Nicole where you’d like to begin.',
        action: 'Ask about private yoga',
      },
      {
        photo: 'beach-class', title: 'Yoga for your group', rate: 'Custom quote based on group size and travel distance',
        body: 'Bring friends together for a bachelorette party, birthday or family gathering, or make time for yoga at a wellness retreat or team event. Nicole adapts the class to your group’s interests and experience. Beginners are welcome. Choose Spanish or a bilingual class. Send Nicole your dates, location and headcount for a quote.',
        action: 'Request a group quote',
      },
    ],
  },
  "gatherings": {
    "eyebrow": "Eastern Puerto Rico",
    "title": "Events and gatherings",
    "intro": "Join us for weekly practice, a moon circle or a special gathering along the coast.",
    "seo": {
      "title": "Community Events & Gatherings in Puerto Rico | Wandering Luna",
      "description": "Explore Yoga & Paddle, Fill Your Own Cup, vision boards and moon circles in eastern Puerto Rico. Check the schedule for upcoming events."
    },
    "introduction": {
      "title": "A place to return to.",
      "body": "A weekly class can start with a few familiar faces and the sound of the waves. Come for yoga on the beach in Luquillo or explore the other places we practice together."
    },
    "meaningTitle": "Ways to gather",
    "meaning": [
      { title: 'Yoga & Paddle', body: 'Enjoy gentle yoga on land and a guided paddleboard tour on the water.' },
      { title: 'Fill Your Own Cup', body: 'Set aside time for yourself in the company of others. Check the schedule for the theme of the next gathering.' },
      { title: 'Vision Board & Journaling', body: 'What would you like to make room for? Explore your ideas in writing and collect images for a vision board.' },
      {
        "title": "Weekly yoga",
        "body": "Make movement part of your week. Check the schedule and confirm the meeting point for your class."
      },
      {
        "title": "Moon circles",
        "body": "A circle brings us together to listen, reflect and mark the passing of another moon."
      },
      {
        "title": "Workshops and collaborations",
        "body": "Have an idea for a workshop or a gathering in your neighborhood? Tell Nicole who you’d like to bring together."
      }
    ],
    "retreatLink": "Explore retreats",
    "community": {
      "title": "Time together by the sea.",
      "body": "On evenings like this one, the light fades, the candles come out and the beach becomes a place to sit together. For a longer pause, explore our retreats."
    },
    "upcoming": {
      "title": "Upcoming events",
      "body": "Check the schedule for dates, meeting places and availability. If an event isn’t listed, ask Nicole about the next gathering."
    }
  },
  "retreats": {
    "eyebrow": "Practice · Place · Time",
    "title": "Step away. Come closer.",
    "intro": "Make room for practice, place and connection beyond the rhythm of a weekly class.",
    "seo": {
      "title": "Retreats & Longer-Form Practice | Wandering Luna Puerto Rico",
      "description": "Discover the philosophy behind Wandering Luna’s retreats: slowing down, presence and community. Learn what future announcements will share and get in touch."
    },
    "introduction": {
      "title": "Time to be here.",
      "body": "A retreat gives us time to notice the things we often rush past, from the first stretch of the morning to a conversation after practice."
    },
    "philosophy": {
      "title": "A slower rhythm for practice.",
      "body": "Imagine finishing a practice without having to hurry away. Stay a little longer, listen to the sounds around you and make space for a conversation or a quiet moment alone."
    },
    "details": {
      "title": "The details come with the invitation.",
      "body": "Before planning a trip, check with Nicole about the location, dates, what’s included and how to reserve."
    },
    "upcoming": {
      "title": "The next retreat is still to come.",
      "body": "No retreat dates or destinations are announced here yet. If this way of practicing speaks to you, get in touch with a question or follow Wandering Luna on Instagram for future announcements."
    }
  },
  "about": {
    "eyebrow": "The person behind Wandering Luna",
    "title": "Meet Nicole.",
    "intro": "From the beach in Luquillo to a circle of friends, Nicole brings people together on Puerto Rico’s east coast.",
    "seo": {
      "title": "About Wandering Luna & Nicole | Yoga in Puerto Rico",
      "description": "Meet Nicole, the person behind Wandering Luna. Explore an approach to yoga and gathering shaped by movement, presence, place and community in Puerto Rico."
    },
    "introduction": {
      "title": "A practice at your pace.",
      "body": "Nicole brings people together for yoga and community events on Puerto Rico’s east coast. If you’d prefer a quieter setting, ask her about Reiki, one-on-one yoga or a private practice with your group."
    },
    "approachTitle": "The approach",
    "approach": [
      {
        "title": "Begin with movement",
        "body": "Notice how you feel as you move. Try a smaller stretch or take another breath before you change positions."
      },
      {
        "title": "Stay present",
        "body": "Listen for the waves or the breeze in the palms. Take a moment to rest whenever you need it."
      },
      {
        "title": "Gather in community",
        "body": "Come on your own or bring a friend. A weekly class or moon circle can be a simple way to get to know your neighbors."
      }
    ],
    "place": {
      "title": "Where El Yunque meets the ocean.",
      "body": "In Luquillo, grounding can start with something as simple as feeling the sand shift under your feet. Nicole invites you to bring that same attention to the ground, the air and the people around you in Palmas del Mar and Naguabo."
    }
  },
  "contact": {
    "eyebrow": "Questions · Connection · Possibility",
    "title": "Let’s connect.",
    "intro": "Ask Nicole about Reiki, private yoga, a session for your group or an upcoming event.",
    "seo": {
      "title": "Contact Wandering Luna | Yoga in Eastern Puerto Rico",
      "description": "Contact Nicole on Instagram about Reiki, private yoga, group sessions, community events, collaborations and future retreats in eastern Puerto Rico."
    },
    "reachOut": {
      "title": "Start a conversation.",
      "body": "Send Nicole a message on Instagram with the practice you’re interested in, your preferred dates and where you’d like to meet. For a private group, include how many people would join. Nicole can discuss availability with you."
    },
    "topicsTitle": "What brings you here?",
    "topics": [
      { title: 'Plan a private session', body: 'Explore Reiki, individual yoga and classes for your group before you write to Nicole.', path: 'private-experiences', label: 'See private experiences' },
      {
        "title": "Find a practice",
        "body": (schedulerUrl ? "Explore the schedule and the three practice areas. Review session details and reserve on the schedule page, or ask about practice through Instagram." : "Explore the schedule and the three practice areas. Online reservations are not connected yet; you can ask about practice through Instagram."),
        "path": "schedule",
        "label": "Explore the schedule"
      },
      {
        "title": "Gather or collaborate",
        "body": "Curious about intentional gatherings or an idea you would like to share? Read about the gatherings, then start a conversation on Instagram.",
        "path": "gatherings",
        "label": "Explore events and gatherings"
      },
      {
        "title": "Ask about future retreats",
        "body": "Learn about Wandering Luna’s approach to longer-form experiences. Confirmed announcements will be shared when they are ready.",
        "path": "retreats",
        "label": "Explore the retreat approach"
      }
    ]
  },
  "publicShared": {
    "instagramLabel": "Connect on Instagram",
    "contactLabel": "Get in touch",
    "channelLabels": {
      "email": "Email",
      "phone": "Phone",
      "whatsapp": "WhatsApp"
    }
  },
    schedule: {
      eyebrow: 'Yoga · Eastern Puerto Rico', title: 'Find your next practice.',
      intro: 'Make room for movement, breath and a little time for yourself.',
      seo: { title: 'Yoga Schedule in Eastern Puerto Rico | Wandering Luna', description: (schedulerUrl ? "Explore yoga with Wandering Luna in Eastern Puerto Rico. Find practice areas, review session details and reserve your practice online." : 'Explore weekly yoga with Wandering Luna in Eastern Puerto Rico. Find practice areas and learn how online reservations will work when booking opens.') },
      introduction: { title: 'On the mat or by the water?', body: 'Browse weekly yoga and special events below. Check the date and meeting point before you book. For a session just for you or your group, contact Nicole first.' },
      booking: { title: 'Online reservations are on the way.', body: 'Booking will be handled through Acuity. Reservations are not open on this site yet. Visit Wandering Luna on Instagram for updates and questions about upcoming practices.' },
      stepsTitle: 'When online booking opens', stepsIntro: 'A simple path from choosing a practice to making time for it.',
      steps: [
        { title: 'Choose your offering', body: 'Review the published date, location and offering details before choosing a practice.' },
        { title: 'Reserve online', body: 'Complete your reservation through Acuity once online booking is available.' },
        { title: 'Receive confirmation', body: 'Look for your booking confirmation and the details for your chosen practice.' },
      ],
    },
    locations: {
      eyebrow: 'Our practice areas', title: 'Practice across Eastern Puerto Rico.',
      intro: 'Three places to explore, with movement and connection at the center.',
      seo: { title: 'Yoga Locations in Eastern Puerto Rico | Wandering Luna', description: 'Explore Wandering Luna practice areas in Luquillo, Palmas del Mar and Naguabo. Discover each area and find your way to the schedule.' },
      sectionTitle: 'Find your place to practice.', sectionIntro: 'These areas are part of Wandering Luna’s practice community. The exact meeting place will be confirmed with each offering.',
    },
    places: {
      luquillo: {
        name: 'Luquillo', eyebrow: 'Eastern Puerto Rico · Luquillo', title: 'Beach yoga in Luquillo',
        intro: 'Where El Yunque meets the ocean.',
        summary: 'Practice yoga on the beach in Luquillo.',
        seo: { title: 'Beach yoga in Luquillo | Wandering Luna', description: 'Practice beach yoga in Luquillo, Puerto Rico, where El Yunque meets the ocean. Explore the practice and check the Wandering Luna schedule.' },
        practice: { title: 'Practice yoga on the beach in Luquillo.', body: 'Feel the sand beneath your feet and let the sound of the waves bring you back to your breath. Check the meeting point for your session before you head to the beach.' },
      },
      'palmas-del-mar': {
        name: 'Palmas del Mar', eyebrow: 'Eastern Puerto Rico · Palmas del Mar', title: 'Yoga in Palmas del Mar, Puerto Rico',
        intro: 'Palmas del Mar, in Humacao, is another setting for Wandering Luna’s practice community in eastern Puerto Rico.',
        summary: 'Discover Wandering Luna’s practice community in the Palmas del Mar area.',
        seo: { title: 'Yoga in Palmas del Mar, Puerto Rico | Wandering Luna', description: 'Explore yoga with Wandering Luna in the Palmas del Mar area of Humacao, Puerto Rico. Learn about the practice and visit the schedule for booking updates.' },
        practice: { title: 'A pause in Palmas del Mar.', body: 'Give yourself a little time to arrive, spread out your mat and settle into the rhythm of your breath. Look for Palmas del Mar on the schedule.' },
      },
      naguabo: {
        name: 'Naguabo', eyebrow: 'Eastern Puerto Rico · Naguabo', title: 'Yoga in Naguabo, Puerto Rico',
        intro: 'Join Nicole for yoga in Naguabo on Puerto Rico’s east coast. Check the schedule for the next session.',
        summary: 'Find a connection to Wandering Luna’s yoga practice in the Naguabo area.',
        seo: { title: 'Yoga in Naguabo, Puerto Rico | Wandering Luna', description: 'Explore Wandering Luna’s yoga practice in the Naguabo area of eastern Puerto Rico. Learn what guides the practice and visit the schedule for booking information.' },
        practice: { title: 'A moment to slow down.', body: 'Take a breath between movements. Notice where your feet touch the ground. Check the schedule for a chance to practice with Nicole in Naguabo.' },
      },
    },
    shared: {
      viewSchedule: 'View schedule', exploreLocation: 'Explore', exploreLocations: 'Explore the locations', allLocations: 'All practice areas',
      locationShortcuts: 'Explore a practice area', relatedLocations: 'Keep exploring', instagram: 'Visit Wandering Luna on Instagram', bookingStatus: 'Booking updates',
      expectations: { title: 'Before you head out', body: 'Check the meeting point, what to bring and any weather updates for your session. If you have questions, reach out to Nicole before leaving.' },
      cta: { title: 'Let your next practice begin here.', body: 'Explore the schedule and the path to booking with Wandering Luna.' },
      detailLabels: { venue: 'Venue', address: 'Address', directions: 'Getting there', parking: 'Parking', whatToBring: 'What to bring', weatherNotes: 'Weather notes' },
    },
  },
  es: {
    onlineClasses: {
  "eyebrow": "En vivo · En línea",
  "title": "Practica con Nicole desde donde estés.",
  "intro": "Haz espacio para moverte, respirar y conectar. El yoga en vivo y en línea lleva una práctica guiada a tu propio espacio.",
  "seo": {
    "title": "Clases de Yoga en Línea con Nicole | Wandering Luna",
    "description": "Explora el yoga en vivo y en línea con Nicole. Conoce cómo serán las clases, qué necesitas y cómo reservar con Wandering Luna cuando abran las reservas."
  },
  "homeBody": "Una nueva forma de compartir la práctica, sin importar la distancia. Explora las clases y los talleres en vivo con Nicole.",
  "homeCta": "Ver clases en línea",
  "heroCta": "Ver próximas clases",
  "value": {
    "title": "Tu espacio. Una práctica compartida.",
    "body": "Disfruta de una práctica guiada desde tu casa o desde un lugar donde te sientas a gusto. Muévete, respira y conecta en vivo sin tener que trasladarte a una clase presencial."
  },
  "howTitle": "Cómo funcionan las clases en línea",
  "steps": [
    {
      "title": "Elige una clase",
      "body": "Explora las clases y los talleres en la sección de reservas. Revisa la hora, la zona horaria y los detalles antes de elegir."
    },
    {
      "title": "Reserva tu espacio",
      "body": "Reserva a través de Acuity y sigue las opciones de pago de tu clase. Allí se gestionan las opciones de reserva y las políticas aplicables."
    },
    {
      "title": "Conéctate en vivo",
      "body": "Cuando se confirme tu reserva, revisa la confirmación y los recordatorios para encontrar tus instrucciones privadas de acceso."
    }
  ],
  "bookingTitle": "Próximas clases en línea",
  "comingTitle": "Pronto tendremos clases en línea.",
  "comingBody": "Nicole está preparando una nueva forma de practicar en comunidad desde donde estés. Sigue a Wandering Luna en Instagram para enterarte de las novedades.",
  "instagram": "Síguenos en Instagram",
  "faqTitle": "Antes de comenzar",
  "faq": [
    {
      "title": "¿Cómo funcionan las clases en línea?",
      "body": "Elige y reserva una clase en vivo en la sección de reservas. Recibirás las instrucciones de acceso cuando se confirme tu reserva."
    },
    {
      "title": "¿Qué necesito?",
      "body": "Un dispositivo con acceso a internet y suficiente espacio para participar con comodidad. Revisa los detalles de la clase por si necesitas algo más."
    },
    {
      "title": "¿Puedo participar desde cualquier lugar?",
      "body": "Sí. Las clases en línea te permiten practicar con Nicole sin importar dónde estés. Revisa la zona horaria de la sesión antes de reservar."
    },
    {
      "title": "¿Qué pasa si necesito cancelar?",
      "body": "Consulta la política de cancelación y cambios al reservar. Sigue las instrucciones de tu confirmación de Acuity para gestionar tu reserva."
    },
    {
      "title": "¿Se grabarán las clases?",
      "body": "La disponibilidad de grabaciones puede variar según la clase. Consulta los detalles al reservar; no se garantizan grabaciones."
    }
  ],
  "finalTitle": "Un espacio para conectar.",
  "finalBody": "Descubre la próxima oportunidad de compartir la práctica en línea.",
  "finalCta": "Explorar reservas en línea"
},
'private-experiences': {
    eyebrow: 'Este de Puerto Rico',
    title: 'Experiencias privadas',
    intro: 'Elige Reiki o yoga individual, en pareja o en grupo. Escríbele directamente a Nicole para acordar la fecha y el lugar.',
    seo: {
      title: 'Yoga privado, clases para grupos y Reiki en Puerto Rico | Wandering Luna',
      description: 'Coordina con Nicole una sesión de Reiki en casa o en la playa. Descubre el yoga individual, en pareja y en grupo en el este de Puerto Rico.',
    },
    soundBath: { title: 'Baños de sonido · Próximamente', body: 'Ponte a gusto y escucha cómo los sonidos crecen y se desvanecen. Sigue a Nicole en Instagram para conocer las fechas de los primeros baños de sonido como sesiones independientes.' },
    services: [
      {
        photo: 'flower-cups', title: 'Reiki', rate: '$90 · 75 minutos',
        body: 'Nicole va a tu casa, a la playa o a otro lugar al aire libre que elijan en conjunto. Tómate un momento para bajar el ritmo y volver a tu centro mientras Nicole enfoca la práctica en los siete chakras, desde la raíz hasta la corona.',
        action: 'Coordinar Reiki con Nicole',
      },
      {
        photo: 'social-group', title: 'Yoga en pareja', rate: '$111 por pareja',
        body: 'Salgan de la rutina y dedíquense un rato. Nicole adapta la práctica a las necesidades de ambos para que puedan moverse, respirar y descansar a su ritmo.',
        action: 'Planificar una sesión para dos',
      },
      {
        photo: 'seated', title: 'Yoga individual', rate: 'Consulta el precio con Nicole',
        body: 'Quizás sea tu primera vez en el mat o quieras explorar una postura a tu ritmo. Cuéntale a Nicole por dónde te gustaría empezar.',
        action: 'Consultar sobre yoga privado',
      },
      {
        photo: 'beach-class', title: 'Yoga para tu grupo', rate: 'Precio según el tamaño del grupo y la distancia del viaje',
        body: '¿Organizas una despedida de soltera, un cumpleaños o una reunión familiar? También puedes incluir yoga en un retiro de bienestar o una actividad de equipo. Nicole adapta la clase al grupo. No hace falta experiencia previa. Elige una clase en español o bilingüe. Para una cotización, envíale las fechas, el lugar y el número de personas.',
        action: 'Solicitar una cotización',
      },
    ],
  },
  "gatherings": {
    "eyebrow": "Este de Puerto Rico",
    "title": "Eventos y encuentros",
    "intro": "Acompáñanos en la práctica semanal, un círculo de luna o un encuentro especial en la costa.",
    "seo": {
      "title": "Eventos y encuentros en Puerto Rico | Wandering Luna",
      "description": "Descubre Yoga & Paddle, Fill Your Own Cup, tableros de sueños y círculos de luna en el este de Puerto Rico. Consulta las próximas fechas."
    },
    "introduction": {
      "title": "Un lugar al que volver.",
      "body": "Una clase semanal puede comenzar con caras conocidas y el sonido de las olas. Ven a practicar yoga en la playa de Luquillo o descubre los otros lugares donde nos reunimos."
    },
    "meaningTitle": "Formas de encontrarnos",
    "meaning": [
      { title: 'Yoga & Paddle', body: 'Combina yoga suave en tierra con un recorrido guiado en tabla de remo.' },
      { title: 'Fill Your Own Cup', body: 'Regálate un rato para ti en compañía de otras personas. Consulta el horario para conocer el tema del próximo encuentro.' },
      { title: 'Vision board y escritura', body: '¿A qué te gustaría dedicarle más tiempo? Escribe tus ideas y reúne imágenes para crear un tablero de sueños.' },
      {
        "title": "Yoga semanal",
        "body": "Haz del movimiento parte de tu semana. Consulta el horario y confirma el punto de encuentro de tu clase."
      },
      {
        "title": "Círculos de luna",
        "body": "En el círculo nos damos tiempo para escuchar, reflexionar y compartir el paso de otra luna."
      },
      {
        "title": "Talleres y colaboraciones",
        "body": "¿Tienes una idea para un taller o un encuentro en tu comunidad? Cuéntale a Nicole a quiénes te gustaría reunir."
      }
    ],
    "retreatLink": "Explora los retiros",
    "community": {
      "title": "Tiempo en comunidad junto al mar.",
      "body": "En noches como esta, al caer el sol encendemos las velas y nos sentamos en la arena a compartir. Si buscas una pausa más larga, conoce nuestros retiros."
    },
    "upcoming": {
      "title": "Próximos eventos",
      "body": "Consulta las fechas, los puntos de encuentro y la disponibilidad en el horario. Si no ves el evento que buscas, pregúntale a Nicole por el próximo encuentro."
    }
  },
  "retreats": {
    "eyebrow": "Práctica · Lugar · Tiempo",
    "title": "Sal de la rutina. Acércate a ti.",
    "intro": "Haz espacio para la práctica, el entorno y la conexión, más allá del ritmo de una clase semanal.",
    "seo": {
      "title": "Retiros y Práctica con Más Tiempo | Wandering Luna Puerto Rico",
      "description": "Conoce la intención de los retiros de Wandering Luna: bajar el ritmo, estar presente y compartir en comunidad. Descubre qué incluirán los anuncios y cómo contactarnos."
    },
    "introduction": {
      "title": "Tiempo para estar aquí.",
      "body": "En un retiro hay tiempo para disfrutar lo que a veces pasa de prisa, desde el primer estiramiento del día hasta una conversación después de la práctica."
    },
    "philosophy": {
      "title": "Otro ritmo para la práctica.",
      "body": "Imagina terminar una práctica sin tener que salir corriendo. Quédate un poco más, escucha lo que te rodea y disfruta de una conversación o de un rato a solas."
    },
    "details": {
      "title": "Los detalles llegan con la invitación.",
      "body": "Antes de planificar tu viaje, consulta con Nicole las fechas, el lugar, qué incluye el retiro y cómo reservar."
    },
    "upcoming": {
      "title": "El próximo retiro está por venir.",
      "body": "Aquí todavía no se han anunciado fechas ni destinos de retiros. Si te interesa esta forma de practicar, escríbenos con tus preguntas o sigue a Wandering Luna en Instagram para conocer las próximas novedades."
    }
  },
  "about": {
    "eyebrow": "La persona detrás de Wandering Luna",
    "title": "Conoce a Nicole.",
    "intro": "Desde la playa de Luquillo hasta un círculo de amistades, Nicole reúne a la comunidad en la costa este de Puerto Rico.",
    "seo": {
      "title": "Sobre Wandering Luna y Nicole | Yoga en Puerto Rico",
      "description": "Conoce a Nicole, la persona detrás de Wandering Luna. Descubre una manera de practicar yoga y reunirnos desde el movimiento, la presencia y la comunidad en Puerto Rico."
    },
    "introduction": {
      "title": "Una práctica a tu ritmo.",
      "body": "Nicole reúne a la gente para practicar yoga y compartir en eventos comunitarios en la costa este de Puerto Rico. Si prefieres un espacio más íntimo, pregúntale por el Reiki, el yoga individual o una práctica privada con tu grupo."
    },
    "approachTitle": "Nuestra manera de practicar",
    "approach": [
      {
        "title": "Comenzar con el movimiento",
        "body": "Observa cómo te sientes al moverte. Prueba un estiramiento más suave o respira una vez más antes de cambiar de postura."
      },
      {
        "title": "Estar presentes",
        "body": "Escucha las olas o la brisa entre las palmeras. Tómate un momento para descansar cuando lo necesites."
      },
      {
        "title": "Reunirnos en comunidad",
        "body": "Ven por tu cuenta o con alguien más. Una clase semanal o un círculo de luna puede ser una forma sencilla de conocer a tus vecinos."
      }
    ],
    "place": {
      "title": "Donde El Yunque se encuentra con el mar.",
      "body": "En Luquillo, sentir cómo se mueve la arena bajo los pies puede ayudarte a volver al presente. En Palmas del Mar y Naguabo, Nicole te invita a prestar esa misma atención al suelo que te sostiene, al aire y a quienes practican contigo."
    }
  },
  "contact": {
    "eyebrow": "Preguntas · Conexión · Posibilidades",
    "title": "Conversemos.",
    "intro": "Pregúntale a Nicole por el Reiki, el yoga privado, una sesión para tu grupo o los próximos eventos.",
    "seo": {
      "title": "Contacta a Wandering Luna | Yoga en el Este de Puerto Rico",
      "description": "Escríbele a Nicole por Instagram para consultar sobre Reiki, yoga privado, sesiones grupales, eventos, colaboraciones y retiros en el este de Puerto Rico."
    },
    "reachOut": {
      "title": "Comienza la conversación.",
      "body": "Escríbele a Nicole por Instagram. Cuéntale qué práctica te interesa, qué fechas te convienen y dónde te gustaría reunirte. Para una sesión privada en grupo, incluye cuántas personas participarían y consulta la disponibilidad."
    },
    "topicsTitle": "¿Qué te gustaría explorar?",
    "topics": [
      { title: 'Planifica una sesión privada', body: 'Conoce las opciones de Reiki, yoga individual y clases para tu grupo antes de escribirle a Nicole.', path: 'private-experiences', label: 'Ver experiencias privadas' },
      {
        "title": "Encontrar una práctica",
        "body": (schedulerUrl ? "Explora el horario y las tres áreas de práctica. Revisa los detalles de cada sesión y reserva desde el horario, o consulta sobre la práctica por Instagram." : "Explora el horario y las tres áreas de práctica. Las reservas en línea todavía no están conectadas; puedes consultar sobre la práctica por Instagram."),
        "path": "schedule",
        "label": "Explora el horario"
      },
      {
        "title": "Reunirnos o colaborar",
        "body": "¿Te interesan los encuentros con intención o tienes una idea que compartir? Conoce nuestra propuesta y comienza la conversación en Instagram.",
        "path": "gatherings",
        "label": "Explora eventos y encuentros"
      },
      {
        "title": "Preguntar por futuros retiros",
        "body": "Conoce la visión de Wandering Luna para las experiencias con más tiempo. Los anuncios se compartirán cuando sus detalles estén confirmados.",
        "path": "retreats",
        "label": "Explora la propuesta de retiros"
      }
    ]
  },
  "publicShared": {
    "instagramLabel": "Conecta por Instagram",
    "contactLabel": "Escríbenos",
    "channelLabels": {
      "email": "Correo electrónico",
      "phone": "Teléfono",
      "whatsapp": "WhatsApp"
    }
  },
    schedule: {
      eyebrow: 'Yoga · Este de Puerto Rico', title: 'Encuentra tu próxima práctica.',
      intro: 'Haz espacio para moverte, respirar y dedicarte un momento.',
      seo: { title: 'Horario de Yoga en el Este de Puerto Rico | Wandering Luna', description: (schedulerUrl ? "Conoce la práctica de yoga de Wandering Luna en el este de Puerto Rico. Explora las áreas, revisa los detalles y reserva tu práctica en línea." : 'Conoce la práctica semanal de yoga de Wandering Luna en el este de Puerto Rico. Explora las áreas y cómo reservarás cuando se habiliten las reservas en línea.') },
      introduction: { title: '¿En el mat o junto al mar?', body: 'Explora las clases semanales y los eventos especiales. Confirma la fecha y el punto de encuentro antes de reservar. Para una sesión individual o en grupo, escríbele primero a Nicole.' },
      booking: { title: 'Pronto podrás reservar en línea.', body: 'Las reservas se gestionarán a través de Acuity. Todavía no se pueden hacer reservas desde este sitio. Visita a Wandering Luna en Instagram para conocer las novedades y consultar sobre las próximas prácticas.' },
      stepsTitle: 'Cuando se habiliten las reservas', stepsIntro: 'Un proceso sencillo para elegir tu práctica y hacerle espacio en tu día.',
      steps: [
        { title: 'Elige tu práctica', body: 'Revisa la fecha, el lugar y los detalles publicados antes de elegir una actividad.' },
        { title: 'Reserva en línea', body: 'Completa tu reserva a través de Acuity cuando esté disponible la opción de reservar.' },
        { title: 'Recibe tu confirmación', body: 'Busca la confirmación de tu reserva y los detalles de la práctica que elegiste.' },
      ],
    },
    locations: {
      eyebrow: 'Dónde practicamos', title: 'Practica en el este de Puerto Rico.',
      intro: 'Tres lugares para explorar, con el movimiento y la conexión como punto de partida.',
      seo: { title: 'Lugares para Practicar Yoga en el Este de Puerto Rico | Wandering Luna', description: 'Explora las áreas de práctica de Wandering Luna en Luquillo, Palmas del Mar y Naguabo. Conoce cada área y consulta el horario.' },
      sectionTitle: 'Encuentra tu lugar para practicar.', sectionIntro: 'Estas áreas forman parte de la comunidad de Wandering Luna. El punto de encuentro se confirmará con cada actividad.',
    },
    places: {
      luquillo: {
        name: 'Luquillo', eyebrow: 'Este de Puerto Rico · Luquillo', title: 'Yoga en la playa de Luquillo',
        intro: 'Donde El Yunque se encuentra con el mar.',
        summary: 'Practica yoga en la playa de Luquillo.',
        seo: { title: 'Yoga en la playa de Luquillo | Wandering Luna', description: 'Practica yoga en la playa de Luquillo, Puerto Rico, donde El Yunque se encuentra con el mar. Conoce la práctica y consulta el horario de Wandering Luna.' },
        practice: { title: 'Practica yoga en la playa de Luquillo.', body: 'Siente la arena bajo los pies y deja que el sonido de las olas te guíe de vuelta a tu respiración. Confirma el punto de encuentro de tu sesión antes de ir a la playa.' },
      },
      'palmas-del-mar': {
        name: 'Palmas del Mar', eyebrow: 'Este de Puerto Rico · Palmas del Mar', title: 'Yoga en Palmas del Mar, Puerto Rico',
        intro: 'Palmas del Mar, en Humacao, es otra de las áreas que reúne a la comunidad de práctica de Wandering Luna en el este de Puerto Rico.',
        summary: 'Conoce la comunidad de práctica de Wandering Luna en el área de Palmas del Mar.',
        seo: { title: 'Yoga en Palmas del Mar, Puerto Rico | Wandering Luna', description: 'Explora el yoga de Wandering Luna en el área de Palmas del Mar, en Humacao, Puerto Rico. Conoce la práctica y consulta las novedades sobre las reservas.' },
        practice: { title: 'Una pausa en Palmas del Mar.', body: 'Llega con calma, extiende tu mat y escucha el ritmo de tu respiración. Busca Palmas del Mar en el horario.' },
      },
      naguabo: {
        name: 'Naguabo', eyebrow: 'Este de Puerto Rico · Naguabo', title: 'Yoga en Naguabo, Puerto Rico',
        intro: 'Practica yoga con Nicole en Naguabo, en la costa este de Puerto Rico. Consulta el horario para encontrar la próxima sesión.',
        summary: 'Conecta con la práctica de yoga de Wandering Luna en el área de Naguabo.',
        seo: { title: 'Yoga en Naguabo, Puerto Rico | Wandering Luna', description: 'Explora la práctica de yoga de Wandering Luna en el área de Naguabo, en el este de Puerto Rico. Conoce su enfoque y consulta la información sobre las reservas.' },
        practice: { title: 'Un momento para bajar el ritmo.', body: 'Haz una pausa entre movimientos. Siente el suelo bajo los pies. Consulta el horario para practicar con Nicole en Naguabo.' },
      },
    },
    shared: {
      viewSchedule: 'Ver horario', exploreLocation: 'Explorar', exploreLocations: 'Explora los lugares', allLocations: 'Todas las áreas de práctica',
      locationShortcuts: 'Explora un área de práctica', relatedLocations: 'Sigue explorando', instagram: 'Visita a Wandering Luna en Instagram', bookingStatus: 'Novedades sobre las reservas',
      expectations: { title: 'Antes de salir', body: 'Revisa el punto de encuentro, qué llevar y cualquier aviso sobre el tiempo. Si tienes dudas, escríbele a Nicole antes de salir.' },
      cta: { title: 'Tu próxima práctica comienza aquí.', body: 'Explora el horario y conoce cómo reservar con Wandering Luna.' },
      detailLabels: { venue: 'Lugar', address: 'Dirección', directions: 'Cómo llegar', parking: 'Estacionamiento', whatToBring: 'Qué traer', weatherNotes: 'Información sobre el tiempo' },
    },
  },
};

/** Semantic path only; callers first validate the locale URL via resolveRoute. */
export function secondaryMetadata(locale: Locale, semanticPath: string): PageSEO | undefined {
  const copy = secondaryContent[locale];
  if (semanticPath === 'private-experiences' || semanticPath === 'gatherings' || semanticPath === 'retreats' || semanticPath === 'about' || semanticPath === 'contact') return copy[semanticPath].seo;
  if (semanticPath === 'schedule') return copy.schedule.seo;
  if (semanticPath === 'locations') return copy.locations.seo;
  if (semanticPath.startsWith('locations/')) return copy.places[semanticPath.slice(10) as LocationSlug]?.seo;
}

export function visibleVenueDetails(details?: VenueDetails): [keyof VenueDetails, string][] {
  return (Object.entries(details ?? {}) as [keyof VenueDetails, string][]).filter(([, value]) => value.trim().length > 0);
}
