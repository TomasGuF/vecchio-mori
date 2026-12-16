import { ArrowLeft, CalendarCheck } from 'lucide-react';
import { MenuSection } from '@/components/MenuSection';
import {
  GoogleMapsIcon,
  InstagramIcon,
  WhatsAppIcon,
} from '@/components/ui/brand-icons';
import { Button, ButtonLink } from '@/components/ui/button';
import { SITE_CONFIG, type StoreStatus } from '@/data/config';
import { MENU_PILLARS, type MenuCategory, type MenuPillar } from '@/data/menu';
import { cn } from '@/lib/utils';
import { isModifiedClick } from '@/utils/navigation';

interface CartaPageProps {
  storeStatus: StoreStatus;
  activePillar: MenuPillar | null;
  activeCategory: MenuCategory | null;
  highlightedItemId: string | null;
  onPillarChange: (pillar: MenuPillar | null) => void;
  onCategoryChange: (category: MenuCategory) => void;
  onOpenReservation: () => void;
  onOpenRecommender: () => void;
  onNavigateHome: (sectionHash?: string) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

const PILLAR_NUMERALS: Record<MenuPillar, string> = {
  cucina: 'I',
  pizzeria: 'II',
  cocteleria: 'III',
  vinos: 'IV',
};

export function CartaPage({
  storeStatus,
  activePillar,
  activeCategory,
  highlightedItemId,
  onPillarChange,
  onCategoryChange,
  onOpenReservation,
  onOpenRecommender,
  onNavigateHome,
}: CartaPageProps) {
  const isCover = !activePillar;
  const activePillarLabel = activePillar
    ? MENU_PILLARS.find((p) => p.id === activePillar)?.label
    : null;

  const handleHomeLink =
    (sectionHash?: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (isModifiedClick(e)) return;
      e.preventDefault();
      onNavigateHome(sectionHash);
    };

  return (
    <div className="relative isolate min-h-screen bg-[#23150F] text-[#FAF4E8]">
      {/* Rustic woven Italian gingham tablecloth backdrop — the leather cover & cotton sheet rest directly on it */}
      <div
        aria-hidden="true"
        className="italian-tablecloth-backdrop pointer-events-none fixed inset-0 -z-10 select-none no-print"
      />

      {/* Adaptive top bar: warm burnished leather on cover & desktop folio; ivory-seamless on open chapter */}
      <header
        className={cn(
          'sticky top-0 z-40 h-16 backdrop-blur-md transition-colors duration-300 no-print',
          isCover
            ? 'bg-[#22140E]/82 text-[#FAF4E8] shadow-[0_10px_28px_-14px_rgba(0,0,0,0.55)]'
            : 'bg-[#251710]/92 text-[#FAF4E8] shadow-[0_10px_28px_-14px_rgba(0,0,0,0.45)]'
        )}
      >
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-4">
            {activePillar ? (
              <button
                type="button"
                onClick={() => onPillarChange(null)}
                className="group inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full py-1.5 pr-1 text-xs font-medium text-[#D6C6B2] transition-colors duration-200 hover:text-[#FAF4E8] sm:pr-2"
              >
                <ArrowLeft
                  className="h-4 w-4 text-[#C9A84C] transition-transform duration-200 group-hover:-translate-x-0.5"
                  strokeWidth={1.6}
                />
                <span>Portada</span>
              </button>
            ) : (
              <a
                href="/"
                onClick={handleHomeLink()}
                className="group inline-flex shrink-0 items-center gap-1.5 rounded-full py-1.5 pr-1 text-xs font-medium text-[#D6C6B2] transition-colors duration-200 hover:text-[#FAF4E8] sm:pr-2"
              >
                <ArrowLeft
                  className="h-4 w-4 text-[#C9A84C] transition-transform duration-200 group-hover:-translate-x-0.5"
                  strokeWidth={1.6}
                />
                <span>Inicio</span>
              </a>
            )}

            <span
              className="h-4 w-px shrink-0 bg-[#C9A84C]/28"
              aria-hidden="true"
            />

            <span className="truncate whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.22em] text-[#E5CE8E] sm:text-xs">
              {activePillar && activePillarLabel
                ? `${PILLAR_NUMERALS[activePillar]} · ${activePillarLabel}`
                : SITE_CONFIG.brandName.toUpperCase()}
            </span>
          </div>

          <Button
            variant="heroLight"
            size="sm"
            onClick={onOpenReservation}
            className="px-3.5 sm:px-4"
            aria-label="Reservar mesa"
          >
            <CalendarCheck className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span className="hidden sm:inline">Reservar mesa</span>
            <span className="sm:hidden">Reservar</span>
          </Button>
        </div>
      </header>

      <main className="relative z-10">
        <MenuSection
          storeStatus={storeStatus}
          activePillar={activePillar}
          activeCategory={activeCategory}
          onPillarChange={onPillarChange}
          onCategoryChange={onCategoryChange}
          highlightedItemId={highlightedItemId}
          onOpenRecommender={onOpenRecommender}
        />
      </main>

      {/* Deep leather & gold embossed footer */}
      <footer className="relative z-10 border-t border-[#C9A84C]/14 bg-[#1A0F0A] py-12 text-[#FAF4E8] no-print">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-5 text-center sm:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-[0.18em] text-[#CBBBA7]">
            <a
              href="/"
              onClick={handleHomeLink()}
              className="transition-colors duration-200 hover:text-[#E5CE8E]"
            >
              Inicio
            </a>
            <a
              href="/#galeria"
              onClick={handleHomeLink('galeria')}
              className="transition-colors duration-200 hover:text-[#E5CE8E]"
            >
              Galería
            </a>
            <a
              href="/#experiencias"
              onClick={handleHomeLink('experiencias')}
              className="transition-colors duration-200 hover:text-[#E5CE8E]"
            >
              Experiencias
            </a>
            <a
              href="/#horarios"
              onClick={handleHomeLink('horarios')}
              className="transition-colors duration-200 hover:text-[#E5CE8E]"
            >
              Horarios
            </a>
          </div>

          <nav
            className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
            aria-label={`Canales oficiales de ${SITE_CONFIG.brandName}`}
          >
            <ButtonLink
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              variant="heroGhost"
              size="sm"
              className="bg-[#2D1C14] text-[#FAF4E8] before:bg-[#C9A84C] hover:text-[#1F150E]"
            >
              <InstagramIcon className="h-4 w-4 text-current" />
              <span>Instagram</span>
            </ButtonLink>

            <ButtonLink
              href={SITE_CONFIG.whatsappReservationUrl}
              target="_blank"
              rel="noreferrer"
              variant="heroGhost"
              size="sm"
              className="bg-[#2D1C14] text-[#FAF4E8] before:bg-[#C9A84C] hover:text-[#1F150E]"
            >
              <WhatsAppIcon className="h-4 w-4 text-current" />
              <span>WhatsApp</span>
            </ButtonLink>

            <ButtonLink
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              variant="heroGhost"
              size="sm"
              className="bg-[#2D1C14] text-[#FAF4E8] before:bg-[#C9A84C] hover:text-[#1F150E]"
            >
              <GoogleMapsIcon className="h-4 w-4" />
              <span>Google Maps</span>
            </ButtonLink>
          </nav>

          <p className="mt-7 text-xs text-[#9E8B78]">
            © {CURRENT_YEAR} {SITE_CONFIG.brandName} · {SITE_CONFIG.shortAddress}
          </p>
        </div>
      </footer>
    </div>
  );
}
