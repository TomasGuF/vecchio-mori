import { ArrowLeft, CalendarCheck } from 'lucide-react';
import { MenuSection } from '@/components/MenuSection';
import { GoogleMapsIcon, InstagramIcon, WhatsAppIcon } from '@/components/ui/brand-icons';
import { Button, ButtonLink } from '@/components/ui/button';
import { ItalianArtBackdrop } from '@/components/ui/italian-art-backdrop';
import { SITE_CONFIG, type StoreStatus } from '@/data/config';
import { MENU_PILLARS, type MenuCategory, type MenuPillar } from '@/data/menu';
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
  const activePillarLabel = activePillar
    ? MENU_PILLARS.find((p) => p.id === activePillar)?.label
    : null;

  const handleHomeLink = (sectionHash?: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(e)) return;
    e.preventDefault();
    onNavigateHome(sectionHash);
  };

  return (
    <div className="relative isolate min-h-screen bg-[#F6F0E4] text-[#231E18]">
      {/* Artistic fixed sunlit Venetian-plaster & Italian botanical engraving backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10 no-print" aria-hidden="true">
        <ItalianArtBackdrop variant="carta" />
      </div>

      {/* Borderless frosted sunlit QR header */}
      <header className="sticky top-0 z-40 h-16 bg-[#F6F0E4]/88 backdrop-blur-md shadow-[0_8px_24px_-14px_rgba(45,35,22,0.12)] no-print">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-4">
            {activePillar ? (
              <button
                type="button"
                onClick={() => onPillarChange(null)}
                className="group inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full py-1.5 pr-1 text-xs font-medium text-[#6C6255] transition-colors duration-200 hover:text-[#231E18] sm:gap-1.5 sm:pr-2"
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                  strokeWidth={1.6}
                />
                <span>Carta</span>
              </button>
            ) : (
              <a
                href="/"
                onClick={handleHomeLink()}
                className="group inline-flex shrink-0 items-center gap-1 rounded-full py-1.5 pr-1 text-xs font-medium text-[#6C6255] transition-colors duration-200 hover:text-[#231E18] sm:gap-1.5 sm:pr-2"
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                  strokeWidth={1.6}
                />
                <span>Inicio</span>
              </a>
            )}

            <span className="h-4 w-px shrink-0 bg-[#231E18]/15" aria-hidden="true" />

            <span className="truncate whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.2em] text-[#183526] sm:text-xs">
              {activePillarLabel ?? 'VECCHIO MORI'}
            </span>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={onOpenReservation}
            className="px-3 sm:px-4"
            aria-label="Reservar mesa"
          >
            <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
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

      <footer className="relative z-10 bg-[#183526] py-12 text-[#FAF6EE] no-print">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-5 text-center sm:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-[0.18em] text-[#D8D1C2]">
            <a
              href="/"
              onClick={handleHomeLink()}
              className="transition-colors duration-200 hover:text-[#FAF6EE]"
            >
              Inicio
            </a>
            <a
              href="/#experiencias"
              onClick={handleHomeLink('experiencias')}
              className="transition-colors duration-200 hover:text-[#FAF6EE]"
            >
              Experiencias
            </a>
            <a
              href="/#horarios"
              onClick={handleHomeLink('horarios')}
              className="transition-colors duration-200 hover:text-[#FAF6EE]"
            >
              Horarios
            </a>
          </div>

          <nav
            className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
            aria-label="Canales oficiales de Vecchio Mori"
          >
            <ButtonLink
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              variant="forestSurface"
              size="sm"
            >
              <InstagramIcon className="h-4 w-4 text-current" />
              <span>Instagram</span>
            </ButtonLink>

            <ButtonLink
              href={SITE_CONFIG.whatsappReservationUrl}
              target="_blank"
              rel="noreferrer"
              variant="forestSurface"
              size="sm"
            >
              <WhatsAppIcon className="h-4 w-4 text-current" />
              <span>WhatsApp</span>
            </ButtonLink>

            <ButtonLink
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              variant="forestSurface"
              size="sm"
            >
              <GoogleMapsIcon className="h-4 w-4" />
              <span>Google Maps</span>
            </ButtonLink>
          </nav>

          <p className="mt-7 text-xs text-[#B6C5BC]">
            © {CURRENT_YEAR} {SITE_CONFIG.brandName} · {SITE_CONFIG.shortAddress}
          </p>
        </div>
      </footer>
    </div>
  );
}
