import { SITE_CONFIG } from './config';

export interface RestaurantExperience {
  id: string;
  dayLabel: string;
  dateBadge: string;
  time: string;
  title: string;
  caption: string;
  image: string;
  imagePosition?: string;
  defaultReservationTime: string;
  instagramUrl: string;
  highlightNote: string;
}

/**
 * Experiencias, ciclos y novedades verificadas directamente en @vecchiomori (Instagram).
 */
export const EXPERIENCES: RestaurantExperience[] = [
  {
    id: 'jueves-vecchio',
    dayLabel: 'Jueves en Vecchio',
    dateBadge: 'JUEVES',
    time: 'Desde 19:00 hrs',
    title: 'Jueves con Sabor a Italia',
    caption:
      'Cada jueves la casona se enciende al ritmo de Italia: 30% OFF en nuestras pastas frescas artesanales y 2×1 en coctelería de la casa al pedir una pizza de masa madre.',
    image: '/images/menu/limoncello-spritz.jpg',
    imagePosition: '50% 45%',
    defaultReservationTime: '20:00',
    instagramUrl: SITE_CONFIG.instagramUrl,
    highlightNote: 'Pastas & Pizzas · Coctelería 2×1 en terraza y salones',
  },
  {
    id: 'concierto-estrellas',
    dayLabel: 'Concierto Bajo las Estrellas',
    dateBadge: 'NOCHES EN VIVO',
    time: '20:30 hrs',
    title: 'Concierto Bajo las Estrellas',
    caption:
      'Veladas de música en vivo al aire libre en el patio de nuestra casona, entre luces cálidas, limoneros, copas de vino y cocina italiana preparada al momento.',
    image: '/images/casona-terraza.jpg',
    imagePosition: '50% 50%',
    defaultReservationTime: '20:30',
    instagramUrl: SITE_CONFIG.instagramUrl,
    highlightNote: 'Terraza bajo luces cálidas · Cupos limitados por reserva',
  },
  {
    id: 'celebraciones-casona',
    dayLabel: 'Celebraciones & Eventos',
    dateBadge: 'COMEDOR PRIVADO',
    time: 'Lunes a Domingo',
    title: 'Celebraciones en la Casona',
    caption:
      'Salones privados luminosos, mantelería de lino y terraza familiar para cumpleaños, aniversarios y almuerzos largos con la calidez de una mesa italiana.',
    image: '/images/real/casona-salon-ventanales.jpg',
    imagePosition: '50% 62%',
    defaultReservationTime: '13:30',
    instagramUrl: SITE_CONFIG.instagramUrl,
    highlightNote: 'Salones privados · Estacionamiento propio gratuito',
  },
];
