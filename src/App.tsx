import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReservationPrefill } from './components/CartDrawer';
import { EssenceSection } from './components/EssenceSection';
import { EventsSection } from './components/EventsSection';
import { FeaturedSection } from './components/FeaturedSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { HoursLocationSection } from './components/HoursLocationSection';
import { Navbar } from './components/Navbar';
import { getStoreStatus } from './data/config';

const CartaPage = lazy(() =>
  import('./components/CartaPage').then((m) => ({ default: m.CartaPage }))
);
const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);
const RecommenderModal = lazy(() =>
  import('./components/RecommenderModal').then((m) => ({
    default: m.RecommenderModal,
  }))
);
const PrintableMenu = lazy(() =>
  import('./components/PrintableMenu').then((m) => ({
    default: m.PrintableMenu,
  }))
);
import type { RestaurantExperience } from './data/events';
import {
  getPillarForCategory,
  type MenuCategory,
  type MenuPillar,
} from './data/menu';
import {
  buildCartaUrl,
  getDefaultCategoryForPillar,
  getRouteFromPathname,
  parseCartaQuery,
  type AppRoute,
} from './utils/navigation';

const HOME_SECTION_IDS = [
  'inicio',
  'destacados',
  'galeria',
  'experiencias',
  'horarios',
];

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    getRouteFromPathname(window.location.pathname)
  );
  const initialCarta = useMemo(
    () => parseCartaQuery(window.location.search),
    []
  );
  const [activePillar, setActivePillar] = useState<MenuPillar | null>(
    initialCarta.pillar
  );
  const [activeCategory, setActiveCategory] = useState<MenuCategory | null>(
    initialCarta.category
  );
  const [highlightedItemId, setHighlightedItemId] = useState<string | null>(
    initialCarta.dishId
  );

  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [reservationPrefill, setReservationPrefill] =
    useState<ReservationPrefill | null>(null);
  const [recommenderOpen, setRecommenderOpen] = useState(false);
  const highlightTimerRef = useRef<number | null>(null);
  const prefillKeyRef = useRef(0);

  const [storeStatus, setStoreStatus] = useState(() => getStoreStatus());

  useEffect(() => {
    const id = window.setInterval(() => {
      setStoreStatus(getStoreStatus());
    }, 60000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    document.title =
      route === 'carta'
        ? 'Carta Digital — Osteria Bellini'
        : 'Osteria Bellini — Ristorante & Cafetería | Viña del Mar';
  }, [route]);

  useEffect(() => {
    if (route !== 'home' || !window.location.hash) return;
    const targetId = window.location.hash.replace(/^#/, '');
    const rafId = window.requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      const nextRoute = getRouteFromPathname(window.location.pathname);
      setRoute(nextRoute);
      if (nextRoute === 'carta') {
        const parsed = parseCartaQuery(window.location.search);
        setActivePillar(parsed.pillar);
        setActiveCategory(parsed.category);
        setHighlightedItemId(parsed.dishId);
      } else {
        setHighlightedItemId(null);
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (route !== 'carta' || !highlightedItemId) return;
    const targetId = highlightedItemId;
    const rafId = window.requestAnimationFrame(() => {
      const el = document.getElementById(`menu-item-${targetId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
    if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedItemId((curr) => (curr === targetId ? null : curr));
    }, 3500);
    return () => window.cancelAnimationFrame(rafId);
  }, [route, highlightedItemId]);

  useEffect(() => {
    if (route !== 'home') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    for (const id of HOME_SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [route]);

  const openReservationDrawer = useCallback(
    (options?: {
      experience?: RestaurantExperience;
      guests?: string;
      notes?: string;
    }) => {
      if (options?.experience || options?.guests || options?.notes) {
        prefillKeyRef.current += 1;
        setReservationPrefill({
          key: prefillKeyRef.current,
          dayOrEvent: options.experience
            ? `${options.experience.dayLabel} · ${options.experience.title}`
            : undefined,
          time: options.experience?.defaultReservationTime,
          guests: options.guests,
          notes: options.notes,
        });
      }
      setDrawerOpen(true);
    },
    []
  );

  const navigateToCarta = useCallback(
    (options?: { pillar?: MenuPillar; category?: MenuCategory; dishId?: string }) => {
      const nextPillar: MenuPillar | null = options?.category
        ? getPillarForCategory(options.category)
        : (options?.pillar ?? null);
      const nextCategory: MenuCategory | null =
        options?.category ??
        (nextPillar ? getDefaultCategoryForPillar(nextPillar) : null);
      const nextUrl = buildCartaUrl({
        pillar: nextPillar,
        category: nextCategory,
        dishId: options?.dishId,
      });

      window.history.pushState(null, '', nextUrl);
      setActivePillar(nextPillar);
      setActiveCategory(nextCategory);
      setHighlightedItemId(options?.dishId ?? null);
      setRoute('carta');

      if (!options?.dishId) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    },
    []
  );

  const navigateToHome = useCallback((sectionHash?: string) => {
    const nextUrl = sectionHash ? `/#${sectionHash}` : '/';
    window.history.pushState(null, '', nextUrl);
    setHighlightedItemId(null);
    setRoute('home');

    if (sectionHash) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  const handlePillarChange = useCallback((pillar: MenuPillar | null) => {
    const nextCategory = pillar ? getDefaultCategoryForPillar(pillar) : null;
    setActivePillar(pillar);
    setActiveCategory(nextCategory);
    setHighlightedItemId(null);
    window.history.pushState(
      null,
      '',
      buildCartaUrl({ pillar, category: null })
    );
  }, []);

  const handleCategoryChange = useCallback(
    (category: MenuCategory) => {
      setActiveCategory(category);
      setHighlightedItemId(null);
      window.history.replaceState(
        null,
        '',
        buildCartaUrl({ pillar: activePillar, category })
      );
    },
    [activePillar]
  );

  return (
    <div className="min-h-screen bg-[#F6F0E4] text-[#231E18]">
      {route === 'carta' ? (
        <Suspense
          fallback={
            <div className="min-h-screen bg-[#23150F]" aria-busy="true" />
          }
        >
          <CartaPage
            storeStatus={storeStatus}
            activePillar={activePillar}
            activeCategory={activeCategory}
            highlightedItemId={highlightedItemId}
            onPillarChange={handlePillarChange}
            onCategoryChange={handleCategoryChange}
            onOpenReservation={() => openReservationDrawer()}
            onOpenRecommender={() => setRecommenderOpen(true)}
            onNavigateHome={navigateToHome}
          />
        </Suspense>
      ) : (
        <>
          <Navbar
            activeSection={activeSection}
            onOpenReservation={() => openReservationDrawer()}
            onOpenCarta={() => navigateToCarta()}
          />

          <main>
            <Hero
              onOpenReservation={() => openReservationDrawer()}
              onOpenCarta={() => navigateToCarta()}
            />

            <EssenceSection />

            <FeaturedSection
              onJumpToDish={(cat, dishId) =>
                navigateToCarta({ category: cat, dishId })
              }
              onReserveDish={(dishLabel) =>
                openReservationDrawer({
                  notes: `Nos encantaría probar: ${dishLabel}`,
                })
              }
            />

            <GallerySection
              onJumpToDish={(cat, itemId) =>
                navigateToCarta({ category: cat, dishId: itemId })
              }
            />

            <EventsSection
              onReserveExperience={(experience) =>
                openReservationDrawer({ experience })
              }
            />

            <HoursLocationSection
              storeStatus={storeStatus}
              onOpenReservation={() => openReservationDrawer()}
              hideMap={drawerOpen || recommenderOpen}
            />
          </main>

          <Footer />
        </>
      )}

      <FloatingActions />

      {recommenderOpen ? (
        <Suspense fallback={null}>
          <RecommenderModal
            isOpen={recommenderOpen}
            onClose={() => setRecommenderOpen(false)}
            onReserveWithSuggestion={({ guests, notes }) =>
              openReservationDrawer({ guests, notes })
            }
          />
        </Suspense>
      ) : null}

      {drawerOpen ? (
        <Suspense fallback={null}>
          <CartDrawer
            isOpen={drawerOpen}
            prefill={reservationPrefill}
            onClose={() => setDrawerOpen(false)}
          />
        </Suspense>
      ) : null}

      <Suspense fallback={null}>
        <PrintableMenu />
      </Suspense>
    </div>
  );
}
