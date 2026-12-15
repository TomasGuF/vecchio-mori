import type { Dish } from '@/components/ui/dish-orbit-carousel';
import type { MenuCategory } from './menu';

export interface FeaturedDishItem extends Dish {
  id: string;
  category: MenuCategory;
  menuItemId: string;
  pairing: string;
}

/**
 * Platos destacados de Vecchio Mori (Limache) para el Dish Orbit Carousel.
 * Reseñas, autores y valoraciones 100% reales extraídas de Google Maps,
 * depuradas bajo heurísticas de Nielsen (sin textos ni etiquetas redundantes).
 */
export const FEATURED_DISHES: FeaturedDishItem[] = [
  {
    id: 'featured-osobuco',
    menuItemId: 'osobuco-tradizionale',
    category: 'clasicos',
    eyebrow: '01 / 06',
    title: 'Osobuco',
    subtitle: 'Tradizionale',
    image: '/images/plates/plate-osobuco.webp',
    alt: 'Osobuco a la italiana braseado lento con risotto al azafrán y gremolata de limón de Limache',
    rating: 5.0,
    chef: 'Carolina Sepúlveda',
    kitchen: 'Google Maps',
    description:
      '“El osobuco estaba espectacular, los ravioles también. Muy bonito y la comida rica; para los precios actuales no es para nada caro.”',
    likes: 48,
    ingredients: [
      'Osobuco braseado lento',
      'Salsa de vino tinto',
      'Risotto al azafrán',
      'Gremolata de Limache',
    ],
    pairing: 'Maridaje: Carmenere reserva',
    accent: '#B45638',
  },
  {
    id: 'featured-ravioles',
    menuItemId: 'ravioles-artesanales',
    category: 'clasicos',
    eyebrow: '02 / 06',
    title: 'Ravioles',
    subtitle: 'Artesanales',
    image: '/images/plates/plate-ravioles.webp',
    alt: 'Ravioles artesanales hechos a mano en salsa cuatro quesos y nueces tostadas con salvia',
    rating: 5.0,
    chef: 'Gonzalo San Cristóbal',
    kitchen: 'Google Maps',
    description:
      '“Exquisitas pastas, muy bien hechas, excelente atención, para volver.”',
    likes: 54,
    ingredients: [
      'Masa fresca al huevo',
      'Salsa 4 quesos o nogada',
      'Salvia dorada en mantequilla',
      'Parmigiano Reggiano',
    ],
    pairing: 'Maridaje: Chardonnay fresco',
    accent: '#C99B3B',
  },
  {
    id: 'featured-tiramisu',
    menuItemId: 'tiramisu-italiano',
    category: 'clasicos',
    eyebrow: '03 / 06',
    title: 'Tiramisú',
    subtitle: 'Italiano',
    image: '/images/plates/plate-tiramisu.webp',
    alt: 'Tiramisú italiano clásico con crema de mascarpone y cacao amargo',
    rating: 5.0,
    chef: 'Víctor David Ortiz',
    kitchen: 'Google Maps',
    description:
      '“Excelente atención por su propio dueño y esposa. La comida muy rica, sobre todo el Tiramisú, sinceramente uno de los más ricos que he probado.”',
    likes: 67,
    ingredients: [
      'Savoiardi en espresso',
      'Crema de mascarpone',
      'Cacao amargo italiano',
      'Shot de Limoncello frío',
    ],
    pairing: 'Maridaje: Shot de Limoncello frío',
    accent: '#A97843',
  },
  {
    id: 'featured-pistacho',
    menuItemId: 'volcan-pistacho',
    category: 'clasicos',
    eyebrow: '04 / 06',
    title: 'Volcán de',
    subtitle: 'Pistacho',
    image: '/images/plates/plate-pistacho.webp',
    alt: 'Volcán tibio de pistacho con corazón fundente y helado artesanal de vainilla',
    rating: 5.0,
    chef: 'Rocío Caneo Leal',
    kitchen: 'Google Maps',
    description:
      '“La comida es exquisita y el volcán de pistacho es el postre más rico que hemos probado en mucho tiempo. ¡Muy recomendado con un Limoncello Spritz!”',
    likes: 59,
    ingredients: [
      'Bizcocho tibio de pistacho',
      'Centro cremoso fundente',
      'Helado de vainilla',
      'Pistachos tostados',
    ],
    pairing: 'Maridaje: Limoncello Spritz ($7.000)',
    accent: '#6E8F55',
  },
  {
    id: 'featured-antipasto',
    menuItemId: 'tabla-mediterranea',
    category: 'antipasti',
    eyebrow: '05 / 06',
    title: 'Antipasto',
    subtitle: 'De La Casa',
    image: '/images/plates/plate-antipasto.webp',
    alt: 'Antipasto italiano de la casa con bruschettas, caprese y prosciutto',
    rating: 5.0,
    chef: 'Rosario Fuentes',
    kitchen: 'Google Maps',
    description:
      '“¡Muy rico lugar para venir en familia! Exquisitas bruschettas, la mozzarella frita y el osobuco, increíbles.”',
    likes: 41,
    ingredients: [
      'Bruschetta de salmón y alcachofas',
      'Brochetas caprese frescas',
      'Bastones de polenta putanesca',
      'Rollitos de prosciutto',
    ],
    pairing: 'Tabla Mediterránea · $18.500',
    accent: '#C4683E',
  },
  {
    id: 'featured-pizza',
    menuItemId: 'pizza-capo',
    category: 'pizzas',
    eyebrow: '06 / 06',
    title: 'Pizza',
    subtitle: 'Capo',
    image: '/images/plates/plate-pizza.webp',
    alt: 'Pizza napolitana Capo con prosciutto curado, burrata fresca, rúcula, mozzarella y parmesano',
    rating: 5.0,
    chef: 'Camila Araya',
    kitchen: 'Google Maps · Hoy ya en carta',
    description:
      '“La comida me gustó mucho, todo estaba bien preparado. El lugar es acogedor, lindo y luminoso... Sería genial que incorporaran pizza en el menú.”',
    likes: 52,
    ingredients: [
      'Salsa pomodoro y mozzarella',
      'Burrata y Parmigiano',
      'Prosciutto curado',
      'Rúcula fresca',
    ],
    pairing: 'Carta de Verano · $16.000',
    accent: '#3F7352',
  },
];
