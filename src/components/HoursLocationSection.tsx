import {
  Accessibility,
  ArrowUpRight,
  CalendarCheck,
  Car,
  PawPrint,
  Phone,
  Sun,
} from 'lucide-react';
import { SectionEyebrow } from '@/components/ui/badge';
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/brand-icons';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG, type StoreStatus } from '@/data/config';
import { cn } from '@/lib/utils';

interface HoursLocationSectionProps {
  storeStatus: StoreStatus;
  onOpenReservation: () => void;
  hideMap?: boolean;
}

const GROUPED_HOURS = [
  {
    days: 'Lunes a Miércoles',
    hours: '08:00 – 17:00',
    note: 'Cafetería & almuerzos',
    dayIndices: [1, 2, 3],
  },
  {
    days: 'Jueves y Viernes',
    hours: '08:00 – 23:00',
    note: 'Almuerzo, terraza & cena',
    dayIndices: [4, 5],
  },
  {
    days: 'Sábado',
    hours: '09:00 – 23:00',
    note: 'Jornada extendida',
    dayIndices: [6],
  },
  {
    days: 'Domingo',
    hours: '09:00 – 17:00',
    note: 'Almuerzo familiar',
    dayIndices: [0],
  },
] as const;

const CASONA_AMENITIES = [
  { icon: Car, label: 'Estacionamiento gratuito' },
  { icon: Sun, label: 'Terraza al aire libre' },
  { icon: PawPrint, label: 'Pet-friendly' },
  { icon: Accessibility, label: 'Acceso universal' },
] as const;

export function HoursLocationSection({
  storeStatus,
  onOpenReservation,
  hideMap = false,
}: HoursLocationSectionProps) {
  return (
    <section
      id="horarios"
      className="relative scroll-mt-20 overflow-hidden bg-[#EFE7D8] py-20 text-[#231E18] lg:py-28 no-print"
    >
      {/* Subtle sunlit Tuscan plaster radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
        style={{
          background: [
            'radial-gradient(ellipse 58% 48% at 14% 18%, rgba(255, 252, 245, 0.72) 0%, rgba(239, 231, 216, 0) 70%)',
            'radial-gradient(ellipse 52% 46% at 88% 84%, rgba(201, 168, 76, 0.1) 0%, rgba(239, 231, 216, 0) 70%)',
          ].join(', '),
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial header + live status indicator pill */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionEyebrow>HORARIOS Y UBICACIÓN</SectionEyebrow>
            <h2 className="mt-3 font-display text-4xl font-light text-[#231E18] sm:text-5xl">
              Te esperamos en{' '}
              <span className="italic text-[#8F6E24]">Caupolicán 953.</span>
            </h2>
          </div>

          <div className="inline-flex w-fit items-center gap-2.5 rounded-full bg-[#FBF8F2] px-4 py-2 text-xs font-medium text-[#231E18] shadow-[0_10px_28px_-14px_rgba(48,34,18,0.16)]">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              {storeStatus.isOpen ? (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#186B3E] opacity-55" />
              ) : null}
              <span
                className={cn(
                  'relative inline-flex h-2 w-2 rounded-full',
                  storeStatus.isOpen ? 'bg-[#186B3E]' : 'bg-[#B89038]'
                )}
              />
            </span>
            <span>{storeStatus.headline}</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          {/* Left column: Italian concierge schedule folio */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#FBF8F2] p-6 shadow-[0_26px_60px_-30px_rgba(48,34,18,0.16)] sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8F6E24]">
                  Horario de atención
                </p>
                <span
                  className="italian-hairline h-[2px] w-7 shrink-0"
                  aria-hidden="true"
                >
                  <span className="bg-[#186B3E]" />
                  <span className="bg-[#E5DEC9]" />
                  <span className="bg-[#B82927]" />
                </span>
              </div>

              <dl className="mt-6 space-y-1">
                {GROUPED_HOURS.map((group) => {
                  const isToday = (
                    group.dayIndices as readonly number[]
                  ).includes(storeStatus.todayIndex);
                  return (
                    <div
                      key={group.days}
                      className={cn(
                        'flex items-center justify-between gap-4 rounded-2xl px-3.5 py-3 transition-colors duration-200',
                        isToday
                          ? 'bg-[#F3ECE0]'
                          : 'border-b border-[#231E18]/6 last:border-b-0'
                      )}
                    >
                      <div>
                        <dt className="flex items-center gap-2 font-display text-[21px] font-medium leading-tight text-[#231E18]">
                          <span>{group.days}</span>
                          {isToday ? (
                            <span className="rounded-full bg-[#183526] px-2 py-0.5 font-sans text-[9px] font-semibold uppercase tracking-[0.14em] text-[#FAF6EE]">
                              Hoy
                            </span>
                          ) : null}
                        </dt>
                        <p className="mt-0.5 text-[11px] text-[#8C8071]">
                          {group.note}
                        </p>
                      </div>
                      <dd
                        className={cn(
                          'shrink-0 font-sans text-xs tracking-[0.04em] tabular-nums',
                          isToday
                            ? 'font-semibold text-[#183526]'
                            : 'font-medium text-[#574E43]'
                        )}
                      >
                        {group.hours}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              {/* Editorial amenity highlights */}
              <ul
                aria-label="Comodidades de la casona"
                className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-[#231E18]/8 pt-6"
              >
                {CASONA_AMENITIES.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-2 text-[11.5px] text-[#574E43]"
                  >
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-[#8F6E24]"
                      strokeWidth={1.65}
                    />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-[#231E18]/8 pt-6">
              <Button variant="primary" size="lg" onClick={onOpenReservation}>
                <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
                <span>Reservar mesa</span>
              </Button>

              {/* Clean contact channels */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-medium text-[#574E43]">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-1.5 tabular-nums transition-colors duration-200 hover:text-[#231E18]"
                >
                  <Phone
                    className="h-3.5 w-3.5 text-[#8F6E24]"
                    strokeWidth={1.6}
                  />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>

                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-[#231E18]"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-[#8F6E24]" />
                  <span>{SITE_CONFIG.instagramHandle}</span>
                </a>

                <a
                  href={SITE_CONFIG.whatsappReservationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-[#183526]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-[#183526]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Minimalist editorial map plate — same visual language as the Galería mosaic */}
          <div className="group/map relative z-0 isolate overflow-hidden rounded-3xl bg-[#183526] shadow-[0_28px_64px_-28px_rgba(24,42,30,0.34)] [clip-path:inset(0_round_1.5rem)] lg:col-span-7">
            <iframe
              title="Ubicación de Vecchio Mori en Caupolicán 953, Limache"
              src={SITE_CONFIG.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className={cn(
                'italian-map-frame relative z-0 block h-[380px] w-full border-0 sm:h-[460px] lg:h-full lg:min-h-[540px]',
                hideMap && 'invisible pointer-events-none'
              )}
            />

            {/* Whisper-soft deep cypress-olive bottom vignette matching Galería mosaic plates */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-linear-to-t from-[#0D1C14]/88 via-[#102319]/34 to-transparent transition-opacity duration-500"
            />

            {/* Quiet top-right circular affordance identical to Galería mosaic plates */}
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir ubicación de Vecchio Mori en Google Maps"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#102219]/68 text-[#FAF6EE] shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-[#C9A84C] hover:text-[#18261E] sm:top-5 sm:right-5"
            >
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
            </a>

            {/* Minimalist bottom-left mosaic-style typography over cypress vignette (zero bulky boxes) */}
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="group/link absolute bottom-0 left-0 z-20 block max-w-md p-5 text-left sm:p-6 lg:p-7"
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] tabular-nums text-[#E5CE8E]">
                <span>{SITE_CONFIG.shortAddress}</span>
                <span className="mx-2 opacity-65">·</span>
                <span>★ {SITE_CONFIG.googleRating} Google</span>
              </p>

              <p className="mt-1.5 inline-flex items-center gap-2 font-display text-2xl font-medium leading-[1.12] text-[#FAF6EE] transition-colors duration-200 group-hover/link:text-[#E5CE8E] sm:text-3xl">
                <span>Cómo llegar a la Casona</span>
                <ArrowUpRight
                  className="h-5 w-5 opacity-80 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
