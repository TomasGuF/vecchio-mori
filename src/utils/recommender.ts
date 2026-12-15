import { MENU_ITEMS, type MenuItem } from '@/data/menu';

export type PeopleOption = '1' | '2' | '3-4' | '5+';
export type MomentOption = 'almuerzo' | 'terraza' | 'cena';
export type PreferenceOption = 'all' | 'pastas' | 'vegetarian';

export interface RecommendationEntry {
  role: string;
  quantity: number;
  item: MenuItem;
}

export interface RecommendationResult {
  signature: string;
  headline: string;
  note: string;
  entries: RecommendationEntry[];
}

function byId(id: string): MenuItem {
  return MENU_ITEMS.find((i) => i.id === id) ?? MENU_ITEMS[0];
}

export function generateRecommendation(
  params: {
    people: PeopleOption;
    moment: MomentOption;
    preference: PreferenceOption;
  },
  seenSignatures: string[]
): RecommendationResult {
  const qtyMain = params.people === '1' ? 1 : params.people === '2' ? 2 : params.people === '3-4' ? 3 : 4;
  const qtyShare = params.people === '5+' ? 2 : 1;

  const presets: Array<{
    signature: string;
    headline: string;
    note: string;
    entries: RecommendationEntry[];
  }> = [];

  if (params.preference === 'vegetarian') {
    presets.push(
      {
        signature: 'veg-clasica',
        headline: 'Mesa Italiana Vegetariana',
        note: 'Caprese de tomate limachino, pastas artesanales y nuestro Limoncello Spritz.',
        entries: [
          { role: 'Antipasto', quantity: qtyShare, item: byId('ensalada-caprese') },
          { role: 'Pasta fresca', quantity: qtyMain, item: byId('ravioles-artesanales') },
          { role: 'Dolce', quantity: qtyShare, item: byId('volcan-pistacho') },
          { role: 'Maridaje', quantity: qtyMain, item: byId('limoncello-spritz') },
        ],
      },
      {
        signature: 'veg-pizza',
        headline: 'Terraza & Pizza Marguerita',
        note: 'Pizza al estilo napolitano, pesto genovés y nuestro tiramisú clásico.',
        entries: [
          { role: 'Para compartir', quantity: qtyShare, item: byId('pizza-marguerita') },
          { role: 'Pasta', quantity: Math.max(1, qtyMain - 1), item: byId('fetuccini-pesto') },
          { role: 'Coctelería', quantity: qtyMain, item: byId('hugo-spritz') },
          { role: 'Dolce', quantity: qtyShare, item: byId('tiramisu-italiano') },
        ],
      }
    );
  } else if (params.moment === 'terraza') {
    presets.push(
      {
        signature: 'terraza-spritz',
        headline: 'Tarde de Terraza & Spritz',
        note: 'Tabla Mediterránea al centro, Pizza Capo con burrata y coctelería de Limoncello.',
        entries: [
          { role: 'Al centro', quantity: qtyShare, item: byId('tabla-mediterranea') },
          { role: 'Pizzeria', quantity: qtyShare, item: byId('pizza-capo') },
          { role: 'Coctelería', quantity: qtyMain, item: byId('limoncello-spritz') },
          { role: 'Cierre dulce', quantity: qtyShare, item: byId('volcan-pistacho') },
        ],
      },
      {
        signature: 'terraza-jueves',
        headline: 'Clásico de Jueves en Vecchio',
        note: 'Carpaccio de salmón, Pizza Sofia de pistacho y Sorrento refrescante.',
        entries: [
          { role: 'Antipasto', quantity: qtyShare, item: byId('carpaccio-salmon') },
          { role: 'Pizzeria', quantity: qtyShare, item: byId('pizza-sofia') },
          { role: 'Aperitivo', quantity: qtyMain, item: byId('sorrento') },
          { role: 'Dolce', quantity: qtyShare, item: byId('tiramisu-italiano') },
        ],
      }
    );
  } else if (params.preference === 'pastas') {
    presets.push(
      {
        signature: 'pasta-famiglia',
        headline: 'Recorrido de Pastas Artesanales',
        note: 'Lo más aclamado por los amantes de la pasta fresca hecha a mano en Limache.',
        entries: [
          { role: 'Entrada', quantity: qtyShare, item: byId('vitello-tonato') },
          { role: 'Pasta insignia', quantity: Math.max(1, Math.ceil(qtyMain / 2)), item: byId('ravioles-artesanales') },
          { role: 'Clásico italiano', quantity: Math.max(1, Math.floor(qtyMain / 2)), item: byId('fetuccini-pesto') },
          { role: 'Dolce', quantity: qtyShare, item: byId('tiramisu-italiano') },
        ],
      },
      {
        signature: 'pasta-verano',
        headline: 'Pastas & Copa de Toscana',
        note: 'Carpaccio de res, pasta fresca al pesto, Chianti toscano y volcán de pistacho.',
        entries: [
          { role: 'Entrada', quantity: qtyShare, item: byId('carpaccio-res') },
          { role: 'Pasta fresca', quantity: qtyMain, item: byId('fetuccini-pesto') },
          { role: 'Vino', quantity: 1, item: byId('vino-uggiano-chianti') },
          { role: 'Dolce', quantity: qtyShare, item: byId('volcan-pistacho') },
        ],
      }
    );
  } else {
    presets.push(
      {
        signature: 'degustacion-mori',
        headline: 'La Experiencia Vecchio Mori',
        note: 'Los favoritos mejor evaluados por nuestros clientes en Limache.',
        entries: [
          { role: 'Antipasto', quantity: qtyShare, item: byId('tabla-mediterranea') },
          { role: 'Fondo estrella', quantity: Math.max(1, Math.ceil(qtyMain / 2)), item: byId('osobuco-tradizionale') },
          { role: 'Pasta artesanal', quantity: Math.max(1, Math.floor(qtyMain / 2)), item: byId('ravioles-artesanales') },
          { role: 'Dolce', quantity: qtyShare, item: byId('tiramisu-italiano') },
        ],
      },
      {
        signature: 'cena-casona',
        headline: 'Noche Italiana en la Casona',
        note: 'Tártaro de res, Pizza Capo napolitana, vino del Valle de Limache y Spritz.',
        entries: [
          { role: 'Entrada', quantity: qtyShare, item: byId('tartaro-res') },
          { role: 'Para compartir', quantity: qtyShare, item: byId('pizza-capo') },
          { role: 'Vino de Limache', quantity: 1, item: byId('vino-valdeperil-blend') },
          { role: 'Coctelería', quantity: qtyMain, item: byId('limoncello-spritz') },
        ],
      }
    );
  }

  const unseen = presets.find((p) => !seenSignatures.includes(p.signature));
  return unseen ?? presets[0];
}
