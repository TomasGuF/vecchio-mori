import {
  ArrowRight,
  Clock,
  Leaf,
  Search,
  Sparkles,
  Wine,
  X,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG, type StoreStatus } from '@/data/config';
import {
  formatCLP,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MENU_PILLARS,
  PIZZA_CORNICIONE_SAUCES,
  type MenuCategory,
  type MenuItem,
  type MenuPillar,
} from '@/data/menu';
import { cn } from '@/lib/utils';

interface MenuSectionProps {
  storeStatus: StoreStatus;
  activePillar: MenuPillar | null;
  activeCategory: MenuCategory | null;
  onPillarChange: (pillar: MenuPillar | null) => void;
  onCategoryChange: (category: MenuCategory) => void;
  highlightedItemId: string | null;
  onOpenRecommender: () => void;
}

const PILLAR_NUMERALS: Record<MenuPillar, string> = {
  cucina: 'I',
  pizzeria: 'II',
  cocteleria: 'III',
  vinos: 'IV',
};

const WINE_CATEGORIES: ReadonlySet<MenuCategory> = new Set([
  'cabernet',
  'carmenere',
  'blancos',
  'otras-cepas',
]);

function isVeggieFoodDish(item: MenuItem): boolean {
  return (
    Boolean(item.isVegetarian) &&
    (item.category === 'antipasti' ||
      item.category === 'clasicos' ||
      item.category === 'pizzas')
  );
}

function isWineItem(item: MenuItem): boolean {
  return WINE_CATEGORIES.has(item.category);
}

export function MenuSection({
  storeStatus,
  activePillar,
  activeCategory,
  onPillarChange,
  onCategoryChange,
  highlightedItemId,
  onOpenRecommender,
}: MenuSectionProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [veggieOnly, setVeggieOnly] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const currentPillarMeta = useMemo(
    () =>
      activePillar
        ? (MENU_PILLARS.find((p) => p.id === activePillar) ?? null)
        : null,
    [activePillar]
  );

  const pillarCategories = useMemo(
    () =>
      currentPillarMeta
        ? MENU_CATEGORIES.filter((cat) =>
            currentPillarMeta.categories.includes(cat.id)
          )
        : [],
    [currentPillarMeta]
  );

  const resolvedCategory: MenuCategory | null =
    activeCategory ?? pillarCategories[0]?.id ?? null;

  const activeCategoryMeta = useMemo(
    () =>
      resolvedCategory
        ? (MENU_CATEGORIES.find((c) => c.id === resolvedCategory) ?? null)
        : null,
    [resolvedCategory]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;
  const showVeggieFilter =
    activePillar === 'cucina' || activePillar === 'pizzeria';
  const isWineLedgerView = !isSearching && activePillar === 'vinos';

  const visibleItems = useMemo(() => {
    if (isSearching) {
      return MENU_ITEMS.filter((item) => {
        const catLabel =
          MENU_CATEGORIES.find((c) => c.id === item.category)?.label ?? '';
        const haystack =
          `${item.name} ${item.description} ${item.origin ?? ''} ${catLabel}`.toLowerCase();
        return haystack.includes(normalizedQuery);
      });
    }

    if (!resolvedCategory) return [];

    if (showVeggieFilter && veggieOnly && currentPillarMeta) {
      return MENU_ITEMS.filter(
        (item) =>
          currentPillarMeta.categories.includes(item.category) &&
          isVeggieFoodDish(item)
      );
    }

    return MENU_ITEMS.filter((item) => item.category === resolvedCategory);
  }, [
    isSearching,
    normalizedQuery,
    resolvedCategory,
    showVeggieFilter,
    veggieOnly,
    currentPillarMeta,
  ]);

  const handleSelectPillar = (pillarId: MenuPillar) => {
    setSearchQuery('');
    setSearchOpen(false);
    setVeggieOnly(false);
    onPillarChange(pillarId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSelectCategory = (catId: MenuCategory) => {
    setVeggieOnly(false);
    onCategoryChange(catId);
  };

  const openSearch = () => {
    setSearchOpen(true);
    window.requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
  };

  const closeSearch = () => {
    setSearchQuery('');
    setSearchOpen(false);
  };

  // =========================================================================
  // STEP 1: B.1 + A.1 — Burnished Tuscan Leather Menu Cover (Capítulos I–IV)
  // =========================================================================
  if (!currentPillarMeta) {
    return (
      <section
        id="carta"
        className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-10 text-[#FAF4E8] sm:px-8 sm:py-14 no-print"
      >
        {/* Embossed Rustic Tuscan Leather Book Cover Folio */}
        <div className="tuscan-leather-cover relative w-full max-w-[540px] overflow-hidden rounded-[26px] border border-[#C9A84C]/38 px-7 py-10 shadow-[0_44px_100px_-24px_rgba(4,2,1,0.9),inset_0_1px_0_rgba(235,212,150,0.24),inset_0_-2px_8px_rgba(0,0,0,0.52)] sm:px-12 sm:py-12">
          {/* Inner hot-stamped antique-gold bookbinding frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3.5 rounded-[17px] border border-[#C9A84C]/24 shadow-[inset_0_0_24px_rgba(0,0,0,0.28)]"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <img
              src="/images/logo-vecchio-mori.png"
              alt="Vecchio Mori — Ristorante & Cafetería"
              className="h-18 w-auto drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)] sm:h-21"
            />

            <h1 className="sr-only">Carta Digital — Vecchio Mori Limache</h1>

            <span
              className="mt-5 block h-px w-12 bg-[#C9A84C]/42"
              aria-hidden="true"
            />

            <p className="mt-3.5 font-display text-xl italic tracking-[0.02em] text-[#E5CE8E] sm:text-[22px]">
              La nostra carta italiana
            </p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.26em] text-[#B8A592]">
              Caupolicán 953 · Limache
            </p>
          </div>

          {/* 4 Roman-numeral Editorial Chapters */}
          <nav
            className="relative z-10 mt-8 divide-y divide-[#C9A84C]/16 border-y border-[#C9A84C]/22"
            aria-label="Capítulos de la carta"
          >
            {MENU_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => handleSelectPillar(pillar.id)}
                className="group flex w-full cursor-pointer items-center justify-between gap-4 px-2 py-4.5 text-left transition-colors duration-300 hover:bg-[#190D08]/36 sm:px-3.5 sm:py-5"
              >
                <div className="flex min-w-0 items-baseline gap-4 sm:gap-5">
                  <span className="font-heritage w-8 shrink-0 text-sm tracking-[0.14em] text-[#D8B862] drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] transition-colors duration-200 group-hover:text-[#F4E1A6]">
                    {PILLAR_NUMERALS[pillar.id]}
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-2xl font-medium leading-tight text-[#FAF4E8] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] transition-colors duration-200 group-hover:text-[#EED897] sm:text-[27px]">
                      {pillar.label}
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-[#D1C0AD] transition-colors duration-200 group-hover:text-[#EFE4D6]">
                      {pillar.subtitle}
                    </span>
                  </div>
                </div>

                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#C9A84C]/75 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#E5CE8E]"
                  strokeWidth={1.6}
                />
              </button>
            ))}
          </nav>

          {/* Subtle recommender & quiet schedule stamp */}
          <div className="relative z-10 mt-7 flex flex-col items-center text-center">
            <button
              type="button"
              onClick={onOpenRecommender}
              className="group inline-flex cursor-pointer flex-wrap items-center justify-center gap-1.5 py-1 text-xs text-[#D6C6B4] transition-colors duration-200 hover:text-[#FAF4E8] sm:text-[13px]"
            >
              <Sparkles
                className="h-3.5 w-3.5 shrink-0 text-[#C9A84C]"
                strokeWidth={1.5}
              />
              <span>¿No sabes qué pedir?</span>
              <span className="font-medium text-[#E5CE8E] underline decoration-[#C9A84C]/55 underline-offset-4 transition-colors duration-200 group-hover:text-[#FAF4E8]">
                Te armamos la mesa →
              </span>
            </button>

            <p className="mt-5 inline-flex items-center gap-1.5 text-[11px] tracking-[0.04em] text-[#9E8B78]">
              <Clock className="h-3.5 w-3.5 text-[#C9A84C]/80" strokeWidth={1.5} />
              <span>{storeStatus.headline}</span>
            </p>
          </div>
        </div>
      </section>
    );
  }

  // =========================================================================
  // STEP 2: A.1 + C.1 — Cotton Ivory Paper Folio framed inside Leather Binding
  // =========================================================================
  return (
    <section
      id="carta"
      className="min-h-[calc(100vh-4rem)] pb-14 sm:px-6 sm:py-8 lg:px-8 lg:py-10 no-print"
    >
      <div className="cotton-paper-sheet relative mx-auto max-w-5xl text-[#231812] ring-1 ring-[#C9A84C]/32 sm:rounded-[26px]">
        {/* Delicate blind-debossed Italian stationery inner margin frame below tabs (desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-[74px] bottom-4 hidden rounded-[16px] border border-[#8F6E24]/15 sm:block"
        />

        {/* Sticky cotton-ivory category & search navigation */}
        <div className="sticky top-16 z-30 border-b border-[#2A1B14]/12 bg-[#F6EFE1]/92 backdrop-blur-md sm:rounded-t-[26px]">
          <div className="flex items-center justify-between gap-4 px-5 py-3 sm:px-10">
            {searchOpen ? (
              <div className="relative flex w-full items-center">
                <Search
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#8C7B6B]"
                  strokeWidth={1.5}
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar carpaccio, pizza, limoncello, chianti, ravioles..."
                  aria-label="Buscar plato o bebida en la carta"
                  className="h-10 w-full rounded-full border border-[#2A1B14]/12 bg-[#FFFDF8] pr-10 pl-10 text-sm text-[#231812] placeholder:text-[#8C7B6B]"
                />
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Cerrar búsqueda"
                  className="absolute right-3 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#8C7B6B] transition-colors duration-200 hover:text-[#231812]"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>
            ) : (
              <>
                <div className="min-w-0 flex-1 overflow-x-auto no-scrollbar">
                  <div
                    className="flex min-w-max items-center gap-6"
                    role="tablist"
                    aria-label={`Subcategorías de ${currentPillarMeta.label}`}
                  >
                    {pillarCategories.map((cat) => {
                      const isActive = resolvedCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => handleSelectCategory(cat.id)}
                          className={cn(
                            'relative cursor-pointer py-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-200',
                            isActive
                              ? 'text-[#231812]'
                              : 'text-[#8C7B6B] hover:text-[#231812]'
                          )}
                        >
                          {cat.label}
                          {isActive ? (
                            <span className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#B89038]" />
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {showVeggieFilter ? (
                    <button
                      type="button"
                      onClick={() => setVeggieOnly((curr) => !curr)}
                      aria-pressed={veggieOnly}
                      className={cn(
                        'inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors duration-200',
                        veggieOnly
                          ? 'bg-[#2B1B14] text-[#FAF4E8]'
                          : 'bg-[#F0E7D8] text-[#57483B] hover:bg-[#E5D9C4] hover:text-[#231812]'
                      )}
                    >
                      <Leaf
                        className={cn(
                          'h-3.5 w-3.5',
                          veggieOnly ? 'text-[#E5CE8E]' : 'text-[#183526]'
                        )}
                        strokeWidth={1.6}
                      />
                      <span>Veggie</span>
                    </button>
                  ) : null}

                  <button
                    type="button"
                    onClick={openSearch}
                    aria-label="Buscar en la carta"
                    title="Buscar plato o bebida"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F0E7D8] text-[#57483B] transition-colors duration-200 hover:bg-[#E5D9C4] hover:text-[#231812]"
                  >
                    <Search className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Open Cotton Folio Content */}
        <div className="px-5 pt-9 pb-12 sm:px-10 sm:pt-11 sm:pb-14">
          {/* Editorial Chapter Masthead */}
          <div className="border-b border-[#2A1B14]/12 pb-6">
            <div className="flex items-center gap-3">
              <span
                className="italian-hairline h-[2px] w-7 shrink-0"
                aria-hidden="true"
              >
                <span className="bg-[#186B3E]" />
                <span className="bg-[#E5DEC9]" />
                <span className="bg-[#B82927]" />
              </span>
              <span className="eyebrow text-[#8F6E24]">
                {isSearching
                  ? 'BÚSQUEDA EN LA CARTA'
                  : `CAPÍTULO ${PILLAR_NUMERALS[currentPillarMeta.id]} · ${currentPillarMeta.label.toUpperCase()}`}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h1 className="font-display text-3xl font-medium text-[#231812] sm:text-4xl lg:text-[42px]">
                {isSearching
                  ? `Resultados para “${searchQuery}”`
                  : showVeggieFilter && veggieOnly
                    ? `Opciones Vegetarianas · ${currentPillarMeta.label}`
                    : (activeCategoryMeta?.label ?? currentPillarMeta.label)}
              </h1>

              <p className="text-xs italic text-[#7A6B5C] sm:text-[13px]">
                {isSearching
                  ? `${visibleItems.length} ${visibleItems.length === 1 ? 'resultado' : 'resultados'}`
                  : showVeggieFilter && veggieOnly
                    ? `${visibleItems.length} ${visibleItems.length === 1 ? 'opción vegetariana' : 'opciones vegetarianas'}`
                    : activeCategoryMeta?.shortNote}
              </p>
            </div>
          </div>

          {/* Empty state */}
          {visibleItems.length === 0 ? (
            <div className="mt-10 rounded-3xl bg-[#F3EBDC] px-6 py-12 text-center">
              <p className="font-display text-2xl font-medium text-[#231812]">
                No hay opciones con ese filtro en esta categoría.
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setVeggieOnly(false);
                  closeSearch();
                }}
                className="mt-5"
              >
                Ver toda la categoría
              </Button>
            </div>
          ) : isWineLedgerView ? (
            /* =================================================================
               C.1 — AUTHENTIC SOMMELIER WINE LEDGER (Zero repeated stock photos)
               ================================================================= */
            <div
              key={`wine-${resolvedCategory ?? 'none'}`}
              className="featured-review-enter mt-7"
            >
              {/* Ledger column header */}
              <div className="hidden grid-cols-12 items-center border-b border-[#2A1B14]/14 pb-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#8F6E24] sm:grid">
                <span className="col-span-8">Etiqueta &amp; Valle</span>
                <span className="col-span-2 text-right">Copa 150 ml</span>
                <span className="col-span-2 text-right">Botella 750 ml</span>
              </div>

              <div className="divide-y divide-[#2A1B14]/10">
                {visibleItems.map((item) => {
                  const isHighlighted = highlightedItemId === item.id;
                  const houseTag =
                    item.badge === 'ESTRELLA'
                      ? 'Destacado'
                      : item.badge === 'CASA'
                        ? 'Selección de la casa'
                        : null;

                  return (
                    <article
                      key={item.id}
                      id={`menu-item-${item.id}`}
                      className={cn(
                        'grid scroll-mt-36 grid-cols-1 items-baseline gap-2 py-4 transition-colors duration-200 sm:grid-cols-12 sm:gap-4 sm:px-3 sm:py-4.5',
                        isHighlighted
                          ? 'rounded-2xl bg-[#F1E6D2] px-3 ring-1 ring-[#C9A84C]/55'
                          : 'hover:bg-[#F3EBDC]/65'
                      )}
                    >
                      <div className="sm:col-span-8">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                          <h2 className="font-display text-xl font-semibold leading-snug text-[#231812] sm:text-[22px]">
                            {item.name}
                          </h2>
                          {houseTag ? (
                            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#8F6E24]">
                              · {houseTag}
                            </span>
                          ) : null}
                        </div>

                        <p className="mt-1 text-xs leading-relaxed text-[#6E5F51]">
                          {item.origin ? (
                            <span className="font-medium uppercase tracking-[0.14em] text-[#8F6E24]">
                              {item.origin}
                            </span>
                          ) : null}
                          {item.origin ? (
                            <span className="mx-2 opacity-45">·</span>
                          ) : null}
                          <span>{item.description}</span>
                        </p>
                      </div>

                      {/* Desktop aligned Copa & Botella columns */}
                      <div className="hidden text-right tabular-nums sm:col-span-2 sm:block">
                        {item.glassPrice !== undefined ? (
                          <span className="text-sm font-medium text-[#8F6E24]">
                            {formatCLP(item.glassPrice)}
                          </span>
                        ) : (
                          <span className="text-xs text-[#B5A594]">—</span>
                        )}
                      </div>

                      <div className="hidden text-right tabular-nums sm:col-span-2 sm:block">
                        {item.price !== undefined ? (
                          <span className="text-[15px] font-semibold text-[#231812]">
                            {formatCLP(item.price)}
                          </span>
                        ) : (
                          <span className="text-xs text-[#8C7B6B]">
                            En mesa
                          </span>
                        )}
                      </div>

                      {/* Mobile inline Copa + Botella */}
                      <div className="mt-1 flex items-center gap-4 text-xs tabular-nums sm:hidden">
                        {item.price !== undefined ? (
                          <span className="font-semibold text-[#231812]">
                            Botella {formatCLP(item.price)}
                          </span>
                        ) : null}
                        {item.glassPrice !== undefined ? (
                          <span className="font-medium text-[#8F6E24]">
                            Copa {formatCLP(item.glassPrice)}
                          </span>
                        ) : null}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ) : (
            /* =================================================================
               C.1 — EDITORIAL COTTON-PAPER DISH ENTRIES (Gastronomía, Pizzas, Barra)
               ================================================================= */
            <div
              key={`${isSearching ? 'search' : (resolvedCategory ?? 'none')}-${veggieOnly ? 'v' : 'a'}`}
              className="featured-review-enter mt-8 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2"
            >
              {visibleItems.map((item) => {
                const isHighlighted = highlightedItemId === item.id;
                const isVeggie = isVeggieFoodDish(item);
                const wineResult = isWineItem(item);
                const badgeLabel =
                  item.badge === 'ESTRELLA'
                    ? 'Destacado'
                    : item.badge === 'NUEVO'
                      ? 'Nuevo'
                      : null;

                return (
                  <article
                    key={item.id}
                    id={`menu-item-${item.id}`}
                    className={cn(
                      'flex scroll-mt-36 items-start gap-4 border-b border-[#2A1B14]/10 pb-6 transition-colors duration-200',
                      isHighlighted &&
                        'rounded-2xl border-transparent bg-[#F1E6D2] p-4 ring-1 ring-[#C9A84C]/55'
                    )}
                  >
                    {wineResult ? (
                      <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-[#EFE5D4] text-[#8F6E24] sm:h-22 sm:w-22">
                        <Wine className="h-5 w-5" strokeWidth={1.5} />
                        <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.16em]">
                          Cava
                        </span>
                      </div>
                    ) : (
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#EFE5D4] shadow-[0_12px_26px_-16px_rgba(38,24,14,0.34)] sm:h-24 sm:w-24">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
                      <div>
                        <div className="flex items-baseline justify-between gap-2.5">
                          <h2 className="font-display text-[20px] font-semibold leading-snug text-[#231812] sm:text-[21px]">
                            {item.name}
                          </h2>

                          <span
                            aria-hidden="true"
                            className="hidden flex-1 border-b border-dotted border-[#2A1B14]/20 sm:block"
                          />

                          <div className="shrink-0 text-right">
                            {item.price !== undefined ? (
                              <p className="font-sans text-sm font-semibold tabular-nums text-[#231812] sm:text-[15px]">
                                {formatCLP(item.price)}
                              </p>
                            ) : (
                              <p className="text-[11px] font-medium italic text-[#8C7B6B]">
                                En mesa
                              </p>
                            )}
                          </div>
                        </div>

                        {item.origin || item.glassPrice !== undefined ? (
                          <div className="mt-0.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            {item.origin ? (
                              <span className="font-medium uppercase tracking-[0.14em] text-[#8F6E24]">
                                {item.origin}
                              </span>
                            ) : (
                              <span />
                            )}
                            {item.glassPrice !== undefined ? (
                              <span className="tabular-nums text-[#8F6E24]">
                                Copa {formatCLP(item.glassPrice)}
                              </span>
                            ) : null}
                          </div>
                        ) : null}

                        <p className="mt-1.5 text-xs leading-relaxed text-[#5C4E41] sm:text-[13px]">
                          {item.description}
                        </p>
                      </div>

                      {badgeLabel ||
                      isVeggie ||
                      item.isShareable ||
                      item.pairing ? (
                        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#7A6B5C]">
                          {badgeLabel ? (
                            <span className="font-medium uppercase tracking-[0.14em] text-[#8F6E24]">
                              {badgeLabel}
                            </span>
                          ) : null}
                          {isVeggie ? (
                            <span className="inline-flex items-center gap-1 font-medium text-[#183526]">
                              <Leaf className="h-3 w-3" strokeWidth={1.6} />
                              <span>Vegetariano</span>
                            </span>
                          ) : null}
                          {item.isShareable ? (
                            <span>Para compartir</span>
                          ) : null}
                          {item.pairing ? (
                            <span className="italic text-[#8F6E24]">
                              {item.pairing}
                            </span>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Embossed cotton-paper footnote for Neapolitan pizza cornicione dipping sauces */}
          {!isSearching && resolvedCategory === 'pizzas' ? (
            <div className="mt-8 rounded-2xl border border-[#C9A84C]/30 bg-[#F3EBDC]/85 px-6 py-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F6E24]">
                    Acompaña los corniciones (bordes de la pizza)
                  </p>
                  <p className="mt-0.5 text-xs text-[#6E5F51]">
                    Salsas artesanales a elección para untar
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {PIZZA_CORNICIONE_SAUCES.map((sauce) => (
                    <span
                      key={sauce.name}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FAF4E8] px-3.5 py-1.5 text-xs text-[#231812] ring-1 ring-[#2A1B14]/10"
                    >
                      <span className="font-medium">{sauce.name}</span>
                      <span className="font-semibold tabular-nums text-[#8F6E24]">
                        {formatCLP(sauce.price)}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          <p className="mt-10 border-t border-[#2A1B14]/10 pt-7 text-center text-xs leading-relaxed text-[#7A6B5C]">
            {SITE_CONFIG.menuClosing.note}
          </p>

          {/* Bottom Roman Chapter Switcher */}
          <div className="mt-8 flex flex-col items-center gap-5 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {MENU_PILLARS.map((pillar) => {
                const isCurrent = pillar.id === activePillar;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => handleSelectPillar(pillar.id)}
                    className={cn(
                      'inline-flex h-9 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-200',
                      isCurrent
                        ? 'bg-[#2B1B14] text-[#FAF4E8]'
                        : 'bg-[#F0E7D8] text-[#5C4E41] hover:bg-[#E4D7C1] hover:text-[#231812]'
                    )}
                  >
                    <span
                      className={cn(
                        'font-heritage text-[11px]',
                        isCurrent ? 'text-[#E5CE8E]' : 'text-[#8F6E24]'
                      )}
                    >
                      {PILLAR_NUMERALS[pillar.id]}
                    </span>
                    <span>{pillar.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenRecommender}
              className="group inline-flex cursor-pointer items-center gap-1.5 text-xs text-[#6E5F51] transition-colors duration-200 hover:text-[#231812]"
            >
              <Sparkles
                className="h-3.5 w-3.5 text-[#8F6E24]"
                strokeWidth={1.5}
              />
              <span>¿No sabes qué pedir?</span>
              <span className="font-medium text-[#2B1B14] underline decoration-[#B89038]/55 underline-offset-4">
                Te armamos la mesa →
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
