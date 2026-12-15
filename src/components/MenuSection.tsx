import {
  ArrowRight,
  Clock,
  Flame,
  Leaf,
  Martini,
  Search,
  Sparkles,
  UtensilsCrossed,
  Wine,
  X,
} from 'lucide-react';
import { useMemo, useRef, useState, type ReactNode } from 'react';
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

const PILLAR_ICONS: Record<MenuPillar, ReactNode> = {
  cucina: <UtensilsCrossed className="h-[18px] w-[18px]" strokeWidth={1.5} />,
  pizzeria: <Flame className="h-[18px] w-[18px]" strokeWidth={1.5} />,
  cocteleria: <Martini className="h-[18px] w-[18px]" strokeWidth={1.5} />,
  vinos: <Wine className="h-[18px] w-[18px]" strokeWidth={1.5} />,
};

function isVeggieFoodDish(item: MenuItem): boolean {
  return (
    Boolean(item.isVegetarian) &&
    (item.category === 'antipasti' || item.category === 'clasicos' || item.category === 'pizzas')
  );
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
    () => (activePillar ? MENU_PILLARS.find((p) => p.id === activePillar) ?? null : null),
    [activePillar]
  );

  const pillarCategories = useMemo(
    () =>
      currentPillarMeta
        ? MENU_CATEGORIES.filter((cat) => currentPillarMeta.categories.includes(cat.id))
        : [],
    [currentPillarMeta]
  );

  const resolvedCategory: MenuCategory | null =
    activeCategory ?? pillarCategories[0]?.id ?? null;

  const activeCategoryMeta = useMemo(
    () =>
      resolvedCategory
        ? MENU_CATEGORIES.find((c) => c.id === resolvedCategory) ?? null
        : null,
    [resolvedCategory]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;
  const showVeggieFilter = activePillar === 'cucina' || activePillar === 'pizzeria';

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
          currentPillarMeta.categories.includes(item.category) && isVeggieFoodDish(item)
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

  // STEP 1: Serene sunlit Italian 4-pillar portal (zero borders)
  if (!currentPillarMeta) {
    return (
      <section
        id="carta"
        className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center bg-transparent px-5 py-12 text-[#231E18] sm:px-8 no-print"
      >
        <div className="relative z-10 mx-auto flex w-full max-w-[400px] flex-col items-center text-center">
          <img
            src="/images/logo-vecchio-mori-dark.png"
            alt="Vecchio Mori — Ristorante & Cafetería"
            className="h-18 w-auto sm:h-22"
          />

          <h1 className="sr-only">Carta Digital — Vecchio Mori Limache</h1>

          <p className="mt-4 font-display text-xl italic text-[#8F6E24]">
            La nostra carta italiana
          </p>

          <div
            className="mt-7 flex w-full flex-col gap-3"
            role="navigation"
            aria-label="Secciones de la carta"
          >
            {MENU_PILLARS.map((pillar) => (
              <Button
                key={pillar.id}
                variant="alabaster"
                size="lg"
                onClick={() => handleSelectPillar(pillar.id)}
                className="h-14 w-full justify-between bg-[#FBF8F2]/92 px-6 shadow-[0_14px_34px_-18px_rgba(48,34,18,0.18)]"
              >
                <span className="inline-flex items-center gap-3">
                  <span className="text-[#8F6E24] transition-colors duration-300 group-hover:text-[#E5CE8E]">
                    {PILLAR_ICONS[pillar.id]}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                    {pillar.label}
                  </span>
                </span>
                <ArrowRight
                  className="h-4 w-4 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                  strokeWidth={1.5}
                />
              </Button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenRecommender}
            className="group mt-7 inline-flex cursor-pointer flex-wrap items-center justify-center gap-1.5 py-1 text-sm text-[#574E43] transition-colors duration-200 hover:text-[#231E18]"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#8F6E24]" strokeWidth={1.5} />
            <span>¿No sabes qué pedir?</span>
            <span className="font-medium text-[#183526] underline decoration-[#B89038]/55 underline-offset-4 transition-colors duration-200 group-hover:text-[#8F6E24]">
              Te armamos la mesa →
            </span>
          </button>

          <div className="mt-9 flex flex-col items-center gap-1.5 text-xs text-[#6C6255]">
            <span className="inline-flex items-center gap-1.5">
              <Clock
                className={`h-3.5 w-3.5 ${storeStatus.isOpen ? 'text-[#183526]' : 'text-[#8C8071]'}`}
                strokeWidth={1.5}
              />
              <span>{storeStatus.headline}</span>
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C8071]">
              {SITE_CONFIG.shortAddress}
            </span>
          </div>
        </div>
      </section>
    );
  }

  // STEP 2: Focused borderless sunlit Italian category list with official CLP prices & dish photography
  return (
    <section
      id="carta"
      className="min-h-[calc(100vh-4rem)] bg-transparent pb-20 text-[#231E18] no-print"
    >
      <div className="sticky top-16 z-30 bg-[#F6F0E4]/88 backdrop-blur-md shadow-[0_8px_22px_-16px_rgba(45,35,22,0.12)]">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          {searchOpen ? (
            <div className="relative flex w-full items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#8C8071]"
                strokeWidth={1.5}
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar carpaccio, pizza, limoncello, chianti, ravioles..."
                aria-label="Buscar plato o bebida en la carta"
                className="h-10 w-full rounded-full bg-[#FBF8F2] pr-10 pl-10 text-sm text-[#231E18] placeholder:text-[#8C8071] shadow-[0_8px_20px_-14px_rgba(48,34,18,0.18)]"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Cerrar búsqueda"
                className="absolute right-3 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#8C8071] transition-colors duration-200 hover:text-[#231E18]"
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
                            ? 'text-[#231E18]'
                            : 'text-[#8C8071] hover:text-[#231E18]'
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
                        ? 'bg-[#183526] text-[#FAF6EE]'
                        : 'bg-[#FBF8F2] text-[#574E43] hover:bg-[#EAE0CE] hover:text-[#231E18]'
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
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FBF8F2] text-[#574E43] transition-colors duration-200 hover:bg-[#EAE0CE] hover:text-[#231E18]"
                >
                  <Search className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-5 pt-8 sm:px-8 sm:pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pb-2">
          <h1 className="font-display text-3xl font-semibold text-[#231E18] sm:text-4xl">
            {isSearching
              ? `Resultados para “${searchQuery}”`
              : showVeggieFilter && veggieOnly
                ? `Opciones Vegetarianas · ${currentPillarMeta.label}`
                : (activeCategoryMeta?.label ?? currentPillarMeta.label)}
          </h1>
          <p className="text-xs text-[#6C6255]">
            {isSearching
              ? `${visibleItems.length} ${visibleItems.length === 1 ? 'resultado' : 'resultados'}`
              : showVeggieFilter && veggieOnly
                ? `${visibleItems.length} ${visibleItems.length === 1 ? 'opción vegetariana' : 'opciones vegetarianas'}`
                : activeCategoryMeta?.shortNote}
          </p>
        </div>

        {visibleItems.length === 0 ? (
          <div className="mt-10 rounded-3xl bg-[#FBF8F2]/90 px-6 py-12 text-center shadow-[0_18px_44px_-24px_rgba(48,34,18,0.16)]">
            <p className="font-display text-xl font-semibold text-[#231E18]">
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
        ) : (
          <div
            key={`${isSearching ? 'search' : (resolvedCategory ?? 'none')}-${veggieOnly ? 'v' : 'a'}`}
            className="featured-review-enter mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5"
          >
            {visibleItems.map((item) => {
              const isHighlighted = highlightedItemId === item.id;
              const isVeggie = isVeggieFoodDish(item);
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
                    'flex scroll-mt-36 items-start gap-4 rounded-3xl p-4 backdrop-blur-sm transition-all duration-200 sm:p-5',
                    isHighlighted
                      ? 'bg-[#FFFFFF] shadow-[0_20px_48px_-18px_rgba(24,53,38,0.28)]'
                      : 'bg-[#FBF8F2]/92 shadow-[0_14px_34px_-22px_rgba(48,34,18,0.14)] hover:bg-[#FFFFFF]'
                  )}
                >
                  <div className="h-22 w-22 shrink-0 overflow-hidden rounded-2xl bg-[#EFE7D8] sm:h-24 sm:w-24">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h2 className="font-display text-lg font-semibold leading-snug text-[#231E18] sm:text-[19px]">
                            {item.name}
                          </h2>
                          {item.origin ? (
                            <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#8F6E24]">
                              {item.origin}
                            </p>
                          ) : null}
                        </div>

                        <div className="shrink-0 text-right">
                          {item.price !== undefined ? (
                            <>
                              <p className="font-sans text-sm font-semibold tabular-nums text-[#183526] sm:text-[15px]">
                                {formatCLP(item.price)}
                              </p>
                              {item.glassPrice !== undefined ? (
                                <p className="mt-0.5 text-[11px] tabular-nums text-[#8F6E24]">
                                  Copa {formatCLP(item.glassPrice)}
                                </p>
                              ) : null}
                            </>
                          ) : (
                            <p className="text-[11px] font-medium text-[#8C8071]">En mesa</p>
                          )}
                        </div>
                      </div>

                      <p className="mt-1.5 text-xs leading-relaxed text-[#574E43] sm:text-[13px]">
                        {item.description}
                      </p>
                    </div>

                    {badgeLabel || isVeggie || item.isShareable || item.pairing ? (
                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#6C6255]">
                        {badgeLabel ? (
                          <span className="rounded-full bg-[#EFE7D8] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#8F6E24]">
                            {badgeLabel}
                          </span>
                        ) : null}
                        {isVeggie ? (
                          <span className="inline-flex items-center gap-1 font-medium text-[#183526]">
                            <Leaf className="h-3 w-3" strokeWidth={1.6} />
                            <span>Vegetariano</span>
                          </span>
                        ) : null}
                        {item.isShareable ? <span>Para compartir</span> : null}
                        {item.pairing ? (
                          <span className="italic text-[#8F6E24]">{item.pairing}</span>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Official cornicione dipping sauces for Neapolitan pizzas */}
        {!isSearching && resolvedCategory === 'pizzas' ? (
          <div className="mt-6 rounded-3xl bg-[#FBF8F2]/92 px-6 py-5 shadow-[0_14px_34px_-22px_rgba(48,34,18,0.14)]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F6E24]">
                  Acompaña los corniciones (bordes de la pizza)
                </p>
                <p className="mt-0.5 text-xs text-[#6C6255]">
                  Salsas artesanales a elección para untar
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {PIZZA_CORNICIONE_SAUCES.map((sauce) => (
                  <span
                    key={sauce.name}
                    className="inline-flex items-center gap-2 rounded-full bg-[#EFE7D8] px-3.5 py-1.5 text-xs text-[#231E18]"
                  >
                    <span className="font-medium">{sauce.name}</span>
                    <span className="font-semibold tabular-nums text-[#183526]">
                      {formatCLP(sauce.price)}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        <p className="mt-8 text-center text-xs leading-relaxed text-[#6C6255]">
          {SITE_CONFIG.menuClosing.note}
        </p>

        <div className="mt-12 flex flex-col items-center gap-5 pt-4 text-center">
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
                      ? 'bg-[#183526] text-[#FAF6EE]'
                      : 'bg-[#FBF8F2]/90 text-[#574E43] hover:bg-[#EAE0CE] hover:text-[#231E18]'
                  )}
                >
                  <span className={isCurrent ? 'text-[#E5CE8E]' : 'text-[#8F6E24]'}>
                    {PILLAR_ICONS[pillar.id]}
                  </span>
                  <span>{pillar.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenRecommender}
            className="group inline-flex cursor-pointer items-center gap-1.5 text-xs text-[#574E43] transition-colors duration-200 hover:text-[#231E18]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#8F6E24]" strokeWidth={1.5} />
            <span>¿No sabes qué pedir?</span>
            <span className="font-medium text-[#183526] underline decoration-[#B89038]/55 underline-offset-4">
              Te armamos la mesa →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
