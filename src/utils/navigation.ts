import type React from 'react';
import {
  MENU_CATEGORIES,
  MENU_PILLARS,
  getPillarForCategory,
  type MenuCategory,
  type MenuPillar,
} from '@/data/menu';

export type AppRoute = 'home' | 'carta';

export interface ParsedCartaParams {
  pillar: MenuPillar | null;
  category: MenuCategory | null;
  dishId: string | null;
}

export function getDefaultCategoryForPillar(pillar: MenuPillar): MenuCategory {
  const found = MENU_PILLARS.find((p) => p.id === pillar);
  return found?.categories[0] ?? 'antipasti';
}

export function getRouteFromPathname(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return clean === '/carta' ? 'carta' : 'home';
}

export function parseCartaQuery(search: string): ParsedCartaParams {
  const params = new URLSearchParams(search);
  const rawCat = params.get('cat');
  const rawPillar = params.get('seccion');
  const dishId = params.get('plato');

  if (rawCat && MENU_CATEGORIES.some((c) => c.id === rawCat)) {
    const category = rawCat as MenuCategory;
    return {
      pillar: getPillarForCategory(category),
      category,
      dishId,
    };
  }

  if (rawPillar && MENU_PILLARS.some((p) => p.id === rawPillar)) {
    const pillar = rawPillar as MenuPillar;
    return {
      pillar,
      category: getDefaultCategoryForPillar(pillar),
      dishId,
    };
  }

  return {
    pillar: null,
    category: null,
    dishId,
  };
}

export function buildCartaUrl(options?: {
  pillar?: MenuPillar | null;
  category?: MenuCategory | null;
  dishId?: string;
}): string {
  const params = new URLSearchParams();
  if (options?.category) {
    params.set('cat', options.category);
  } else if (options?.pillar) {
    params.set('seccion', options.pillar);
  }
  if (options?.dishId) {
    params.set('plato', options.dishId);
  }
  const qs = params.toString();
  return qs ? `/carta?${qs}` : '/carta';
}

export function isModifiedClick(event: React.MouseEvent): boolean {
  return (
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0
  );
}
