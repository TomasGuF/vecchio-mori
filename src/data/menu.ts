export type MenuPillar = 'cucina' | 'pizzeria' | 'cocteleria' | 'vinos';

export type MenuCategory =
  | 'antipasti'
  | 'clasicos'
  | 'pizzas'
  | 'limoncello'
  | 'italianos'
  | 'cervezas'
  | 'cabernet'
  | 'carmenere'
  | 'blancos'
  | 'otras-cepas';

export interface MenuPillarMeta {
  id: MenuPillar;
  label: string;
  subtitle: string;
  categories: MenuCategory[];
}

export interface MenuCategoryMeta {
  id: MenuCategory;
  pillar: MenuPillar;
  label: string;
  shortNote: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  /** Precio oficial en pesos chilenos (CLP). Si el plato es de la carta diurna sin PDF cargado, se muestra "Consultar en mesa". */
  price?: number;
  /** Precio oficial por copa (150 ml) para vinos disponibles por copa. */
  glassPrice?: number;
  /** Valle u origen para vinos (ej. "Colchagua", "Limache", "Toscana, Italia"). */
  origin?: string;
  image: string;
  badge?: 'ESTRELLA' | 'CASA' | 'NUEVO';
  isVegetarian?: boolean;
  isShareable?: boolean;
  pairing?: string;
}

export interface CornicioneSauce {
  name: string;
  price: number;
}

export interface GallerySlide {
  id: string;
  title: string;
  subtitle: string;
  category: MenuCategory;
  menuItemId: string;
  image: string;
  imagePosition?: string;
  description: string;
  reviewQuote?: string;
  reviewAuthor?: string;
}

export function formatCLP(amount: number): string {
  return '$' + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export const PIZZA_CORNICIONE_SAUCES: CornicioneSauce[] = [
  { name: 'Alioli Pesto', price: 1200 },
  { name: 'Miel Mostaza', price: 1200 },
  { name: 'Queso', price: 1400 },
];

export const MENU_PILLARS: MenuPillarMeta[] = [
  {
    id: 'cucina',
    label: 'Gastronomía',
    subtitle: 'Antipasti de Carta de Verano, pastas artesanales, osobuco y dolci',
    categories: ['antipasti', 'clasicos'],
  },
  {
    id: 'pizzeria',
    label: 'Pizzas Napolitanas',
    subtitle: 'Pizzas al estilo napolitano para compartir · 18:00 a 23:00 hrs',
    categories: ['pizzas'],
  },
  {
    id: 'cocteleria',
    label: 'Coctelería & Barra',
    subtitle: 'Tragos de Limoncello, italianos de siempre y cervezas artesanales',
    categories: ['limoncello', 'italianos', 'cervezas'],
  },
  {
    id: 'vinos',
    label: 'Carta de Vinos',
    subtitle: 'Selección chilena, Valle de Limache y Toscana · Botella y copa',
    categories: ['cabernet', 'carmenere', 'blancos', 'otras-cepas'],
  },
];

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: 'antipasti',
    pillar: 'cucina',
    label: 'Gastronomía · Verano',
    shortNote: 'Carta de Verano · Disponible de 18:00 a 23:00 hrs',
  },
  {
    id: 'clasicos',
    pillar: 'cucina',
    label: 'Pastas, Fondos & Dolci',
    shortNote: 'Clásicos de cocina diurna, pastas artesanales, repostería y cafetería',
  },
  {
    id: 'pizzas',
    pillar: 'pizzeria',
    label: 'Pizzas al Estilo Napolitano',
    shortNote: 'Disponible de 18:00 a 23:00 hrs · Masa artesanal y pomodoro italiano',
  },
  {
    id: 'limoncello',
    pillar: 'cocteleria',
    label: 'Limoncello',
    shortNote: 'Coctelería refrescante con Limoncello Vecchio Mori · 18:00 a 23:00 hrs',
  },
  {
    id: 'italianos',
    pillar: 'cocteleria',
    label: 'Los Italianos de Siempre',
    shortNote: 'Aperitivos con Cynar, Vecchio Amaro del Capo y spritz clásicos',
  },
  {
    id: 'cervezas',
    pillar: 'cocteleria',
    label: 'Cervezas Artesanales',
    shortNote: 'Cervecería Loa · Formato 470 cc',
  },
  {
    id: 'cabernet',
    pillar: 'vinos',
    label: 'Cabernet Sauvignon',
    shortNote: 'Botella 750 ml · Etiquetas seleccionadas con opción de copa 150 ml',
  },
  {
    id: 'carmenere',
    pillar: 'vinos',
    label: 'Carmenere',
    shortNote: 'Botella 750 ml · Colchagua, Cachapoal, Maule, Peumo y Apalta',
  },
  {
    id: 'blancos',
    pillar: 'vinos',
    label: 'Merlot & Blancos',
    shortNote: 'Merlot, Sauvignon Blanc y Chardonnay · Botella 750 ml y copa 150 ml',
  },
  {
    id: 'otras-cepas',
    pillar: 'vinos',
    label: 'Otras Cepas & Italia',
    shortNote: 'Blends, Pinot Noir, Valle de Limache y Toscana (Italia)',
  },
];

export function getPillarForCategory(category: MenuCategory): MenuPillar {
  return MENU_CATEGORIES.find((c) => c.id === category)?.pillar ?? 'cucina';
}

/**
 * Carta oficial de Vecchio Mori Limache construida a partir de:
 * - Carta verano.pdf (Gastronomía, Pizzas, Coctelería Limoncello, Italianos de Siempre y Cervezas)
 * - CARTA VECCHIO MORI VINO 2026.pdf (Carta completa de vinos por botella y copa)
 * - Clásicos diurnos verificados en Google Maps (Osobuco, Ravioles, Fetuccini, Tiramisú, Volcán de Pistacho)
 */
export const MENU_ITEMS: MenuItem[] = [
  // =========================================================================
  // GASTRONOMÍA · CARTA DE VERANO (PRECIOS OFICIALES PDF)
  // =========================================================================
  {
    id: 'tabla-mediterranea',
    name: 'Tabla Mediterránea',
    category: 'antipasti',
    price: 18500,
    description:
      'Bastones fritos de polenta con salsa putanesca, bruschetta de salmón y alcachofas, brochetas caprese y rollitos de prosciutto con relleno agridulce.',
    image: '/images/menu/antipasto.jpg',
    badge: 'ESTRELLA',
    isShareable: true,
    pairing: 'Ideal para compartir con Spritz o espumante',
  },
  {
    id: 'carpaccio-salmon',
    name: 'Carpaccio de Salmón',
    category: 'antipasti',
    price: 10500,
    description:
      'Láminas de salmón servidos con alcaparras, parmesano, limonata, cilantro y hojas frescas.',
    image: '/images/menu/carpaccio-salmon.jpg',
    badge: 'CASA',
    pairing: 'Sugerido con Veramonte Sauvignon Blanc',
  },
  {
    id: 'carpaccio-res',
    name: 'Carpaccio de Res',
    category: 'antipasti',
    price: 10000,
    description:
      'Láminas de filete servidos con alcaparras, parmesano, limonata y hojas frescas.',
    image: '/images/menu/carpaccio-res.jpg',
  },
  {
    id: 'tartaro-res',
    name: 'Tártaro de Res',
    category: 'antipasti',
    price: 11500,
    description:
      'Carne de res finamente picada, mezclada con pepinillos encurtidos y alcaparras.',
    image: '/images/menu/tartaro-res.jpg',
    badge: 'CASA',
  },
  {
    id: 'ensalada-caprese',
    name: 'Ensalada Caprese',
    category: 'antipasti',
    price: 10500,
    description:
      'Tomate limachino de temporada con mozzarella di búfala y hojas de albahaca.',
    image: '/images/menu/ensalada-caprese.jpg',
    isVegetarian: true,
  },
  {
    id: 'cima-compartir',
    name: 'Cima para Compartir',
    category: 'antipasti',
    price: 9500,
    description: 'Clásico arrollado de origen genovés, acompañado de hojas frescas.',
    image: '/images/menu/cima-genovesa.jpg',
    isShareable: true,
  },
  {
    id: 'vitello-tonato',
    name: 'Vitello Tonato',
    category: 'antipasti',
    price: 9000,
    description:
      'Láminas de peceto servidos con una emulsión de atún y huevo acompañadas de hojas verdes y alcaparrones.',
    image: '/images/menu/vitello-tonato.jpg',
  },
  {
    id: 'calamar-relleno',
    name: 'Calamar Relleno',
    category: 'antipasti',
    price: 7500,
    description:
      'Pequeñas vainas de calamar salteados y rellenos con una farsa de pescado bañados en su tinta.',
    image: '/images/menu/calamar-relleno.jpg',
  },
  {
    id: 'mollejas-salteadas',
    name: 'Mollejas Salteadas',
    category: 'antipasti',
    price: 7500,
    description:
      'Trozos de mollejas salteadas condimentadas con mostaza, vino blanco y mantequilla, acompañadas de focaccia.',
    image: '/images/menu/mollejas-salteadas.jpg',
  },

  // =========================================================================
  // CLÁSICOS DIURNOS · PASTAS, FONDOS & DOLCI (VERIFICADOS GOOGLE MAPS)
  // =========================================================================
  {
    id: 'osobuco-tradizionale',
    name: 'Osobuco Tradizionale',
    category: 'clasicos',
    description:
      'Osobuco de vacuno de cocción lenta en salsa de vino tinto y vegetales aromáticos, servido tierno con risotto al azafrán o pasta fresca.',
    image: '/images/menu/osobuco.jpg',
    badge: 'ESTRELLA',
    pairing: 'Maridaje sugerido: Carmenere o Chianti Toscana',
  },
  {
    id: 'ravioles-artesanales',
    name: 'Ravioles Artesanales Rellenos',
    category: 'clasicos',
    description:
      'Pasta fresca rellena elaborada a mano cada jornada, servida a elección con salsa 4 quesos, nogada de nueces o pomodoro tradicional.',
    image: '/images/menu/ravioles.jpg',
    badge: 'ESTRELLA',
    isVegetarian: true,
  },
  {
    id: 'fetuccini-pesto',
    name: 'Fetuccini al Pesto Genovese',
    category: 'clasicos',
    description:
      'Cintas de pasta fresca al huevo envueltas en pesto artesanal de albahaca fresca, aceite de oliva extra virgen, frutos secos y Parmigiano.',
    image: '/images/menu/fetuccini-pesto.jpg',
    badge: 'CASA',
    isVegetarian: true,
  },
  {
    id: 'tiramisu-italiano',
    name: 'Tiramisú Italiano de la Casa',
    category: 'clasicos',
    description:
      'Receta tradicional de la casa con bizcochos embebidos en espresso italiano, cremosa capa de mascarpone y cacao amargo.',
    image: '/images/menu/tiramisu.jpg',
    badge: 'ESTRELLA',
    isVegetarian: true,
  },
  {
    id: 'volcan-pistacho',
    name: 'Volcán de Pistacho',
    category: 'clasicos',
    description:
      'Bizcocho tibio de pistacho con interior cremoso fundente, acompañado de helado artesanal de vainilla y pistachos tostados.',
    image: '/images/menu/volcan-pistacho.jpg',
    badge: 'ESTRELLA',
    isVegetarian: true,
  },
  {
    id: 'espresso-italiano',
    name: 'Espresso & Cappuccino Italiano',
    category: 'clasicos',
    description:
      'Cafetería desde las 08:00 hrs en salón o terraza: espresso, doppio, latte y cappuccino recién extraídos.',
    image: '/images/menu/espresso-cappuccino.jpg',
    isVegetarian: true,
  },

  // =========================================================================
  // PIZZAS AL ESTILO NAPOLITANO (PRECIOS OFICIALES PDF)
  // =========================================================================
  {
    id: 'pizza-capo',
    name: 'Capo',
    category: 'pizzas',
    price: 16000,
    description:
      'Salsa pomodoro, queso mozzarella, parmesano, prosciutto, burrata y rúcula.',
    image: '/images/menu/pizza-prosciutto.jpg',
    badge: 'ESTRELLA',
    isShareable: true,
    pairing: 'Jueves en Vecchio · 2×1 en tragos al pedir una pizza',
  },
  {
    id: 'pizza-gamberetti',
    name: 'Gamberetti',
    category: 'pizzas',
    price: 14000,
    description: 'Salsa pomodoro, queso mozzarella, parmesano y camarones.',
    image: '/images/menu/pizza-gamberetti.jpg',
    isShareable: true,
  },
  {
    id: 'pizza-sofia',
    name: 'Sofia',
    category: 'pizzas',
    price: 13000,
    description:
      'Salsa pomodoro, queso mozzarella, parmesano, mortadela de pistacho, alcachofa y pistacho granulado.',
    image: '/images/menu/pizza-sofia.jpg',
    badge: 'NUEVO',
    isShareable: true,
  },
  {
    id: 'pizza-pepperoni',
    name: 'Pepperoni',
    category: 'pizzas',
    price: 12500,
    description: 'Salsa pomodoro, queso mozzarella, parmesano, pepperoni y aceitunas.',
    image: '/images/menu/pizza-pepperoni.jpg',
    isShareable: true,
  },
  {
    id: 'pizza-marguerita',
    name: 'Marguerita',
    category: 'pizzas',
    price: 10000,
    description: 'Salsa pomodoro, queso mozzarella y parmesano.',
    image: '/images/menu/pizza-margherita.jpg',
    badge: 'CASA',
    isVegetarian: true,
    isShareable: true,
  },

  // =========================================================================
  // COCTELERÍA · LIMONCELLO (PRECIOS OFICIALES PDF)
  // =========================================================================
  {
    id: 'limoncello-spritz',
    name: 'Limoncello Spritz',
    category: 'limoncello',
    price: 7000,
    description: 'Limoncello, espumante y soda.',
    image: '/images/menu/limoncello-spritz.jpg',
    badge: 'ESTRELLA',
    isVegetarian: true,
  },
  {
    id: 'sorrento',
    name: 'Sorrento',
    category: 'limoncello',
    price: 9000,
    description:
      'Limoncello Vecchio Mori, gin, jugo de limón, albahaca y sorbete de limón.',
    image: '/images/menu/cocktail-limon-amalfi.jpg',
    badge: 'NUEVO',
    isVegetarian: true,
  },
  {
    id: 'amalfi-dreams',
    name: 'Amalfi Dreams',
    category: 'limoncello',
    price: 7000,
    description: 'Limoncello Vecchio Mori, vodka limón, jugo de limón y menta.',
    image: '/images/menu/cocktail-limon-amalfi.jpg',
    isVegetarian: true,
  },
  {
    id: 'salve-salvia',
    name: 'Salve Salvia',
    category: 'limoncello',
    price: 6500,
    description: 'Limoncello Vecchio Mori, vodka, jugo de limón y syrup de salvia.',
    image: '/images/menu/limoncello-spritz.jpg',
    isVegetarian: true,
  },
  {
    id: 'maiori-magic',
    name: 'Maiori Magic',
    category: 'limoncello',
    price: 6000,
    description: 'Limoncello Vecchio Mori, Campari y tónica.',
    image: '/images/menu/cocktail-amaro-spritz.jpg',
    isVegetarian: true,
  },
  {
    id: 'limoncello-sky',
    name: 'Limoncello Sky',
    category: 'limoncello',
    price: 6000,
    description:
      'Limoncello Vecchio Mori, jugo de piña, jugo de limón y butterfly tea.',
    image: '/images/menu/cocktail-limoncello-sky.jpg',
    isVegetarian: true,
  },

  // =========================================================================
  // LOS ITALIANOS DE SIEMPRE (PRECIOS OFICIALES PDF)
  // =========================================================================
  {
    id: 'vecchio-bella',
    name: 'Vecchio Bella',
    category: 'italianos',
    price: 7000,
    description: 'Vecchio Amaro del Capo, Grand Marnier, brandy y limón.',
    image: '/images/menu/cocktail-amaro-rocks.jpg',
    badge: 'CASA',
    isVegetarian: true,
  },
  {
    id: 'capo-tonic',
    name: 'Capo Tonic',
    category: 'italianos',
    price: 6500,
    description: 'Vecchio Amaro del Capo, tónica y limón.',
    image: '/images/menu/cocktail-amaro-rocks.jpg',
    isVegetarian: true,
  },
  {
    id: 'capo-arrabiato',
    name: 'Capo Arrabiato',
    category: 'italianos',
    price: 6500,
    description: 'Vecchio Amaro Red, espumante y soda.',
    image: '/images/menu/cocktail-amaro-spritz.jpg',
    isVegetarian: true,
  },
  {
    id: 'hugo-spritz',
    name: 'Hugo Spritz',
    category: 'italianos',
    price: 6000,
    description: 'Licor de saúco Saint Germain, espumante y soda.',
    image: '/images/menu/cocktail-hugo-spritz.jpg',
    isVegetarian: true,
  },
  {
    id: 'cynar-biere',
    name: 'Cynar Biere',
    category: 'italianos',
    price: 6000,
    description: 'Cynar con jugo de limón, cerveza rubia, syrup y mandarinello.',
    image: '/images/menu/cocktail-mandarinello.jpg',
    isVegetarian: true,
  },
  {
    id: 'cynarazo',
    name: 'Cynarazo',
    category: 'italianos',
    price: 5800,
    description: 'Cynar, Aperol, tónica y mandarinello.',
    image: '/images/menu/cocktail-amaro-spritz.jpg',
    isVegetarian: true,
  },
  {
    id: 'capriccio',
    name: 'Capriccio',
    category: 'italianos',
    price: 5500,
    description: 'Vecchio Amaro del Capo, vodka, jugo de limón, naranja y soda.',
    image: '/images/menu/cocktail-mandarinello.jpg',
    isVegetarian: true,
  },
  {
    id: 'sin-cyn',
    name: 'Sin Cyn',
    category: 'italianos',
    price: 4500,
    description: 'Cynar, whisky y Cinzano Rosso.',
    image: '/images/menu/cocktail-amaro-rocks.jpg',
    isVegetarian: true,
  },
  {
    id: 'cynar-julep',
    name: 'Cynar Julep',
    category: 'italianos',
    price: 4500,
    description: 'Cynar, jugo de pomelo, limón, menta y azúcar.',
    image: '/images/menu/cocktail-limon-amalfi.jpg',
    isVegetarian: true,
  },
  {
    id: 'mandarinello-spritz',
    name: 'Mandarinello Spritz',
    category: 'italianos',
    price: 4500,
    description: 'Mandarinello Vecchio Mori, espumante y soda.',
    image: '/images/menu/cocktail-mandarinello.jpg',
    badge: 'CASA',
    isVegetarian: true,
  },

  // =========================================================================
  // CERVEZAS ARTESANALES (PRECIOS OFICIALES PDF)
  // =========================================================================
  {
    id: 'loa-amber-ale',
    name: 'Cerveza Loa Amber Ale',
    category: 'cervezas',
    price: 4000,
    description: 'Otra Ronda · 5.5° · Botella 470 cc.',
    image: '/images/menu/cerveza-artesanal.jpg',
    isVegetarian: true,
  },
  {
    id: 'loa-pale-lager',
    name: 'Cerveza Loa Pale Lager',
    category: 'cervezas',
    price: 4000,
    description: 'Entrenubes · 4.8° · Botella 470 cc.',
    image: '/images/menu/cerveza-artesanal.jpg',
    isVegetarian: true,
  },
  {
    id: 'loa-west-coast-ipa',
    name: 'Cerveza Loa West Coast IPA',
    category: 'cervezas',
    price: 4000,
    description: 'Minga Loca · 6.5° · Botella 470 cc.',
    image: '/images/menu/cerveza-artesanal.jpg',
    isVegetarian: true,
  },

  // =========================================================================
  // CARTA DE VINOS 2026 — CABERNET SAUVIGNON (PRECIOS OFICIALES PDF)
  // =========================================================================
  {
    id: 'vino-veramonte-cs',
    name: 'Veramonte Gran Reserva Orgánico',
    category: 'cabernet',
    price: 16500,
    origin: 'Colchagua',
    description: 'Cabernet Sauvignon orgánico · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-andes-plateau-cs',
    name: 'Andes Plateau 400',
    category: 'cabernet',
    price: 19000,
    glassPrice: 5800,
    origin: 'Maule',
    description: 'Cabernet Sauvignon de altura · Botella 750 ml o copa 150 ml.',
    image: '/images/menu/vino-tinto.jpg',
    badge: 'CASA',
    isVegetarian: true,
  },
  {
    id: 'vino-san-pedro-1865-cs',
    name: 'San Pedro 1865',
    category: 'cabernet',
    price: 21000,
    origin: 'Maipo',
    description: 'Cabernet Sauvignon · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-veramonte-tesis-cs',
    name: 'Veramonte Tesis de Primus',
    category: 'cabernet',
    price: 21500,
    origin: 'Apalta',
    description: 'Cabernet Sauvignon · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-concha-toro-marques-cs',
    name: 'Concha y Toro Marqués de Casa Concha',
    category: 'cabernet',
    price: 23000,
    origin: 'Maipo',
    description: 'Cabernet Sauvignon · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-casa-silva-s38-cs',
    name: 'Casa Silva S38 Single Block',
    category: 'cabernet',
    price: 37800,
    glassPrice: 8000,
    origin: 'Colchagua',
    description: 'Cabernet Sauvignon Single Block · Botella 750 ml o copa 150 ml.',
    image: '/images/menu/vino-tinto.jpg',
    badge: 'ESTRELLA',
    isVegetarian: true,
  },

  // =========================================================================
  // CARTA DE VINOS 2026 — CARMENERE (PRECIOS OFICIALES PDF)
  // =========================================================================
  {
    id: 'vino-veramonte-car',
    name: 'Veramonte Gran Reserva Orgánico',
    category: 'carmenere',
    price: 16500,
    origin: 'Colchagua',
    description: 'Carmenere orgánico · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-tabali-car',
    name: 'Tabalí Pedregoso Gran Reserva',
    category: 'carmenere',
    price: 19000,
    origin: 'Cachapoal',
    description: 'Carmenere Gran Reserva · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-san-pedro-1865-car',
    name: 'San Pedro 1865',
    category: 'carmenere',
    price: 21000,
    origin: 'Maule',
    description: 'Carmenere · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-concha-toro-marques-car',
    name: 'Concha y Toro Marqués de Casa Concha',
    category: 'carmenere',
    price: 23000,
    origin: 'Peumo',
    description: 'Carmenere · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-veramonte-primus-car',
    name: 'Veramonte Primus Orgánico',
    category: 'carmenere',
    price: 26000,
    glassPrice: 6500,
    origin: 'Apalta',
    description: 'Carmenere orgánico · Botella 750 ml o copa 150 ml.',
    image: '/images/menu/vino-tinto.jpg',
    badge: 'CASA',
    isVegetarian: true,
  },

  // =========================================================================
  // CARTA DE VINOS 2026 — MERLOT & BLANCOS (PRECIOS OFICIALES PDF)
  // =========================================================================
  {
    id: 'vino-tabali-merlot',
    name: 'Tabalí Pedregoso Gran Reserva Merlot',
    category: 'blancos',
    price: 19500,
    origin: 'Limarí',
    description: 'Merlot Gran Reserva · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-veramonte-sb',
    name: 'Veramonte Gran Reserva Orgánico Sauvignon Blanc',
    category: 'blancos',
    price: 16500,
    glassPrice: 5000,
    origin: 'Casablanca',
    description: 'Sauvignon Blanc orgánico · Botella 750 ml o copa 150 ml.',
    image: '/images/menu/vino-blanco.jpg',
    badge: 'CASA',
    isVegetarian: true,
  },
  {
    id: 'vino-veramonte-chardonnay',
    name: 'Veramonte Ritual Chardonnay',
    category: 'blancos',
    price: 19500,
    glassPrice: 6000,
    origin: 'Casablanca',
    description: 'Chardonnay · Botella 750 ml o copa 150 ml.',
    image: '/images/menu/vino-blanco.jpg',
    isVegetarian: true,
  },

  // =========================================================================
  // CARTA DE VINOS 2026 — OTRAS CEPAS, LIMACHE & ITALIA (PRECIOS OFICIALES PDF)
  // =========================================================================
  {
    id: 'vino-uggiano-chianti',
    name: 'Bodega Uggiano Fior di Vigna Chianti Blend',
    category: 'otras-cepas',
    price: 22000,
    origin: 'Toscana, Italia',
    description: 'Sangiovese, Canaiolo y cepas toscanas · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    badge: 'ESTRELLA',
    isVegetarian: true,
  },
  {
    id: 'vino-uggiano-sangiovese',
    name: "Bodega Uggiano Governo all'Uso Toscano",
    category: 'otras-cepas',
    price: 24000,
    origin: 'Toscana, Italia',
    description: 'Sangiovese tradicional toscano · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    badge: 'ESTRELLA',
    isVegetarian: true,
  },
  {
    id: 'vino-valdeperil-blend',
    name: 'Hacienda Valdeperil HV Blend Biodinámico',
    category: 'otras-cepas',
    price: 28000,
    origin: 'Limache',
    description: 'Syrah Malbec biodinámico del Valle de Limache · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    badge: 'CASA',
    isVegetarian: true,
  },
  {
    id: 'vino-valdeperil-petnat',
    name: 'Hacienda Valdeperil Pet Nat Rosé',
    category: 'otras-cepas',
    price: 16000,
    origin: 'Limache',
    description: 'Blend Syrah Malbec Rosé natural del Valle de Limache · 500 ml.',
    image: '/images/menu/vino-rose.jpg',
    badge: 'CASA',
    isVegetarian: true,
  },
  {
    id: 'vino-tabali-pinot',
    name: 'Tabalí Pedregoso Gran Reserva Pinot Noir',
    category: 'otras-cepas',
    price: 19000,
    glassPrice: 5700,
    origin: 'Limarí',
    description: 'Pinot Noir Limarí · Botella 750 ml o copa 150 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-requingua-carignan',
    name: 'Requingua Toro de Piedra Gran Reserva Carignan',
    category: 'otras-cepas',
    price: 17500,
    origin: 'Maule',
    description: 'Carignan Gran Reserva · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-casa-silva-pv',
    name: 'Casa Silva Gran Reserva Petit Verdot',
    category: 'otras-cepas',
    price: 18000,
    origin: 'Colchagua',
    description: 'Petit Verdot Gran Reserva · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-kunza-garnacha',
    name: 'Kunza Garnacha',
    category: 'otras-cepas',
    price: 18000,
    origin: 'Atacama',
    description: 'Garnacha del Valle de Atacama · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-veramonte-tesis-blend',
    name: 'Veramonte Tesis de Primus Blend',
    category: 'otras-cepas',
    price: 21000,
    origin: 'Apalta',
    description: 'Ensamblaje Syrah, Malbec, Carmenere, Cabernet y Petit Verdot · 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-ventisquero-cf',
    name: 'Ventisquero Grey Single Block Cabernet Franc',
    category: 'otras-cepas',
    price: 23000,
    origin: 'Maipo',
    description: 'Cabernet Franc Single Block · Botella 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-von-siebenthal',
    name: 'Von Siebenthal Parcela 7 Blend',
    category: 'otras-cepas',
    price: 24000,
    origin: 'Aconcagua',
    description: 'Ensamblaje Cabernet, Merlot, Cabernet Franc y Petit Verdot · 750 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-san-pedro-sideral',
    name: 'San Pedro Sideral Blend',
    category: 'otras-cepas',
    price: 37000,
    glassPrice: 8500,
    origin: 'Cachapoal Andes',
    description: 'Ensamblaje de alta gama · Botella 750 ml o copa 150 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-san-pedro-kankana',
    name: 'San Pedro Kankana del Elqui Syrah 2020',
    category: 'otras-cepas',
    price: 45000,
    glassPrice: 9500,
    origin: 'Cachapoal',
    description: 'Syrah 2020 · Botella 750 ml o copa 150 ml.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
  {
    id: 'vino-veramonte-winemaker',
    name: 'Veramonte Primus Winemaker Selection Blend',
    category: 'otras-cepas',
    price: 47000,
    glassPrice: 9800,
    origin: 'Apalta',
    description: 'Selección del enólogo (Carmenere, Syrah, Cabernet Franc) · 750 ml o copa.',
    image: '/images/menu/vino-tinto.jpg',
    isVegetarian: true,
  },
];

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'gal-casona',
    title: 'Salón Histórico de Adobe',
    subtitle: 'Caupolicán 953 · Limache',
    category: 'antipasti',
    menuItemId: 'tabla-mediterranea',
    image: '/images/real/casona-salon-adobe.jpg',
    imagePosition: '50% 48%',
    description:
      'Una casona tradicional con salones de mantelería blanca, muro histórico de adobe, comedor privado, estacionamiento propio y terraza al aire libre.',
    reviewQuote:
      '“El lugar es acogedor, lindo y luminoso. Cuenta con buen estacionamiento y una terraza muy agradable.”',
    reviewAuthor: 'Camila Araya · Google Maps 5★',
  },
  {
    id: 'gal-fetuccini',
    title: 'Fetuccini al Pesto',
    subtitle: 'Pasta fresca artesanal',
    category: 'clasicos',
    menuItemId: 'fetuccini-pesto',
    image: '/images/menu/fetuccini-pesto.jpg',
    imagePosition: '50% 50%',
    description:
      'Pasta fresca al huevo amasada cada día, envuelta en pesto genovés aromático de albahaca, aceite de oliva extra virgen y Parmigiano.',
    reviewQuote:
      '“Exquisitas pastas, muy bien hechas, excelente atención, para volver.”',
    reviewAuthor: 'Gonzalo San Cristóbal · Google Maps 5★',
  },
  {
    id: 'gal-pizza',
    title: 'Pizza de Masa Madre',
    subtitle: 'Estilo napolitano',
    category: 'pizzas',
    menuItemId: 'pizza-marguerita',
    image: '/images/menu/pizza-margherita.jpg',
    imagePosition: '50% 52%',
    description:
      'Masa artesanal fermentada en casa con borde aireado, salsa pomodoro italiano, queso mozzarella, parmesano y albahaca fresca.',
    reviewQuote:
      '“Jueves en Vecchio: 30% OFF en pastas y 2x1 en tragos al comprar una pizza.”',
    reviewAuthor: '@vecchiomori · Instagram oficial',
  },
  {
    id: 'gal-cafeteria',
    title: 'Cafetería Italiana',
    subtitle: 'Desde las 08:00 hrs',
    category: 'clasicos',
    menuItemId: 'espresso-italiano',
    image: '/images/menu/espresso-cappuccino.jpg',
    imagePosition: '50% 50%',
    description:
      'Mañanas de café recién extraído y sobremesas dulces en salón o terraza: espresso, doppio, latte y cappuccino italiano.',
    reviewQuote:
      '“El tiramisú estaba delicioso y su shot de Limoncello igual. ¡Muy recomendado!”',
    reviewAuthor: 'Constanza Acevedo · Google Maps 5★',
  },
  {
    id: 'gal-pasta-artesanal',
    title: 'Hecho a Mano Cada Día',
    subtitle: 'Pastas rellenas de la casa',
    category: 'clasicos',
    menuItemId: 'ravioles-artesanales',
    image: '/images/real/pasta-artesanal-real.jpg',
    imagePosition: '50% 50%',
    description:
      'Ravioles y pastas frescas armadas a mano cada jornada en nuestra cocina, pensadas para acompañar con salsa cuatro quesos, nogada o pomodoro.',
    reviewQuote:
      '“El osobuco estaba espectacular, los ravioles también. Muy bonito y la comida rica.”',
    reviewAuthor: 'Carolina Sepúlveda · Google Maps 5★',
  },
  {
    id: 'gal-tavola',
    title: 'La Tavola Familiar',
    subtitle: 'Para compartir sin apuro',
    category: 'antipasti',
    menuItemId: 'tabla-mediterranea',
    image: '/images/real/mesa-italiana-real.jpg',
    imagePosition: '50% 42%',
    description:
      'El corazón de Vecchio Mori: pizzas recién salidas del horno, pastas frescas y copas alrededor de un mantel de lino para disfrutar en familia.',
    reviewQuote:
      '“¡Muy rico lugar para venir en familia! Exquisitas bruschettas, la mozzarella frita y el osobuco, increíbles.”',
    reviewAuthor: 'Rosario Fuentes · Google Maps 5★',
  },
];
