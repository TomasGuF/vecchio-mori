import { CalendarCheck, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { isModifiedClick } from '@/utils/navigation';

interface NavbarProps {
  activeSection: string;
  onOpenReservation: () => void;
  onOpenCarta: () => void;
}

const NAV_LINKS = [
  { id: 'inicio', label: 'INICIO', href: '#inicio', isCarta: false },
  { id: 'destacados', label: 'DESTACADOS', href: '#destacados', isCarta: false },
  { id: 'galeria', label: 'GALERÍA', href: '#galeria', isCarta: false },
  { id: 'experiencias', label: 'EXPERIENCIAS', href: '#experiencias', isCarta: false },
  { id: 'carta', label: 'CARTA', href: '/carta', isCarta: true },
  { id: 'horarios', label: 'HORARIOS', href: '#horarios', isCarta: false },
];

export function Navbar({
  activeSection,
  onOpenReservation,
  onOpenCarta,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(220, window.innerHeight * 0.52);
      setOverHero(window.scrollY < threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLightBar = !overHero || mobileOpen;

  return (
    <header
      className={cn(
        'fixed top-0 z-40 w-full py-4 transition-colors duration-300 no-print',
        isLightBar
          ? 'bg-[#FAF9F5]/88 backdrop-blur-md shadow-[0_8px_28px_-14px_rgba(24,48,68,0.12)]'
          : 'bg-linear-to-b from-[#2A1E13]/52 to-transparent'
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Desktop navigation — reveals espresso-ink Vecchio Mori logo only once scrolled past Hero */}
        <div className="hidden items-center gap-8 lg:flex">
          <a
            href="#inicio"
            aria-label="Vecchio Mori — Volver al inicio"
            className={cn(
              'transition-all duration-300',
              overHero
                ? 'pointer-events-none -ml-2 w-0 overflow-hidden opacity-0'
                : 'w-auto opacity-100'
            )}
          >
            <img
              src="/images/logo-vecchio-mori-dark.png"
              alt="Vecchio Mori"
              className="h-6 w-auto"
            />
          </a>

          <nav className="flex items-center gap-6 xl:gap-7" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={
                    link.isCarta
                      ? (e) => {
                          if (isModifiedClick(e)) return;
                          e.preventDefault();
                          onOpenCarta();
                        }
                      : undefined
                  }
                  className={cn(
                    'group relative py-1 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-200',
                    isLightBar
                      ? isActive
                        ? 'text-[#231E18]'
                        : 'text-[#6C6255] hover:text-[#231E18]'
                      : isActive
                        ? 'text-[#FAF6EE]'
                        : 'text-[#FAF6EE]/78 hover:text-[#FAF6EE]'
                  )}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 -bottom-1 h-[1.5px] origin-center rounded-full transition-transform duration-200',
                      isActive
                        ? isLightBar
                          ? 'scale-x-100 bg-[#B89038]'
                          : 'scale-x-100 bg-[#E5CE8E]'
                        : 'scale-x-0 bg-[#C9A84C] group-hover:scale-x-100'
                    )}
                  />
                </a>
              );
            })}
          </nav>
        </div>

        <div className="hidden items-center lg:flex">
          <Button
            variant={isLightBar ? 'primary' : 'heroLight'}
            size="default"
            onClick={onOpenReservation}
          >
            <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
            <span>Reservar mesa</span>
          </Button>
        </div>

        {/* Mobile header */}
        <div className="flex w-full items-center justify-between lg:hidden">
          <a
            href="#inicio"
            className="inline-flex items-center"
            aria-label="Vecchio Mori — Ir al inicio"
          >
            <img
              src={
                isLightBar
                  ? '/images/logo-vecchio-mori-dark.png'
                  : '/images/logo-vecchio-mori.png'
              }
              alt="Vecchio Mori Ristorante"
              className="h-6 w-auto"
            />
          </a>

          <div className="flex items-center gap-2">
            <Button
              variant={isLightBar ? 'primary' : 'heroLight'}
              size="sm"
              onClick={onOpenReservation}
              className="px-3.5"
              aria-label="Reservar mesa"
            >
              <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
              <span>Reservar</span>
            </Button>

            <Button
              variant={isLightBar ? 'iconLight' : 'iconHero'}
              size="icon"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.6} />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Borderless sunlit mobile navigation drawer */}
      {mobileOpen ? (
        <nav
          className="mt-3 bg-[#F6F0E4] px-5 py-6 shadow-[0_18px_36px_-18px_rgba(45,35,22,0.18)] lg:hidden"
          aria-label="Navegación móvil"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    setMobileOpen(false);
                    if (link.isCarta && !isModifiedClick(e)) {
                      e.preventDefault();
                      onOpenCarta();
                    }
                  }}
                  className={cn(
                    'rounded-full px-4 py-3 text-xs font-medium uppercase tracking-[0.22em] transition-colors duration-200',
                    isActive
                      ? 'bg-[#EAE0CE] text-[#183526]'
                      : 'text-[#231E18] hover:bg-[#EFE7D8]'
                  )}
                >
                  {link.label}
                </a>
              );
            })}
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                setMobileOpen(false);
                onOpenReservation();
              }}
              className="mt-4 w-full"
            >
              <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
              <span>Reservar mesa</span>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
