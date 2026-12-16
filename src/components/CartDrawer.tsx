import {
  CalendarCheck,
  Check,
  Clock,
  MessageSquare,
  Phone,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { WhatsAppIcon } from '@/components/ui/brand-icons';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG } from '@/data/config';
import { EXPERIENCES } from '@/data/events';
import { cn } from '@/lib/utils';
import {
  buildReservationMessage,
  type ReservationForm,
  type TableZone,
} from '@/utils/reservation';

export interface ReservationPrefill {
  key: number;
  dayOrEvent?: string;
  time?: string;
  guests?: string;
  notes?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  prefill?: ReservationPrefill | null;
  onClose: () => void;
}

const RESERVATION_TIME_SLOTS = [
  '09:30',
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
];

const GUEST_OPTIONS = ['2 personas', '4 personas', '6 personas', '8+ personas'];
const ZONE_OPTIONS: TableZone[] = ['Salón', 'Terraza', 'Privado'];

const RESERVATION_OCCASION_OPTIONS = [
  'Almuerzo en la Casona (Lun a Dom)',
  'Cena de Jueves a Sábado (hasta 23:00 hrs)',
  ...EXPERIENCES.map((ev) => `${ev.dayLabel} · ${ev.title}`),
  'Desayuno / Cafetería de mañana',
];

export function CartDrawer({ isOpen, prefill, onClose }: CartDrawerProps) {
  const [reservationForm, setReservationForm] = useState<ReservationForm>({
    customerName: '',
    guests: '4 personas',
    dayOrEvent: RESERVATION_OCCASION_OPTIONS[0] ?? 'Almuerzo en la Casona',
    time: '13:30',
    zone: 'Terraza',
    notes: '',
  });

  const [lastPrefillKey, setLastPrefillKey] = useState<number | null>(null);
  const [reservationError, setReservationError] = useState<string | null>(null);
  const [copiedFeedback, setCopiedFeedback] = useState(false);

  if (prefill && prefill.key !== lastPrefillKey) {
    setLastPrefillKey(prefill.key);
    setReservationForm((prev) => ({
      ...prev,
      dayOrEvent: prefill.dayOrEvent ?? prev.dayOrEvent,
      time: prefill.time ?? prev.time,
      guests: prefill.guests ?? prev.guests,
      notes: prefill.notes ?? prev.notes,
    }));
  }

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmitWhatsApp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reservationForm.customerName.trim()) {
      setReservationError('Ingresa tu nombre para preparar la reserva.');
      return;
    }

    setReservationError(null);
    const message = buildReservationMessage(reservationForm);
    try {
      await navigator.clipboard.writeText(message);
      setCopiedFeedback(true);
      window.setTimeout(() => setCopiedFeedback(false), 5000);
    } catch {
      // Clipboard may be unavailable; continue opening official WhatsApp link
    }

    window.open(SITE_CONFIG.whatsappReservationUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#231A11]/55 backdrop-blur-xs no-print"
      role="dialog"
      aria-modal="true"
      aria-label={`Reservar mesa en ${SITE_CONFIG.brandName}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="flex h-full w-full max-w-md flex-col bg-[#FAF6EE] text-[#231E18] shadow-[-20px_0_60px_rgba(35,26,17,0.18)]">
        <div className="px-6 pt-6 pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#183526] text-[#FAF6EE]">
                <CalendarCheck className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold leading-tight text-[#231E18]">
                  Reservar mesa
                </h2>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-[#8C8071]">
                  {SITE_CONFIG.shortAddress}
                </p>
              </div>
            </div>

            <Button
              variant="iconLight"
              size="icon-sm"
              onClick={onClose}
              aria-label="Cerrar panel de reserva"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <form
            id="whatsapp-reservation-form"
            onSubmit={handleSubmitWhatsApp}
            className="space-y-5"
          >
            <div className="rounded-2xl bg-[#EFE7D8] p-4">
              <p className="text-xs leading-relaxed text-[#574E43]">
                Completa los datos de tu visita. Copiamos tu mensaje listo y abrimos el WhatsApp
                oficial de reservas de <span className="font-semibold text-[#231E18]">{SITE_CONFIG.brandName}</span>.
              </p>
            </div>

            <div>
              <label htmlFor="res-name" className="block text-xs font-medium text-[#6C6255]">
                Nombre
              </label>
              <div className="relative mt-1.5">
                <User
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#8F6E24]"
                  strokeWidth={1.5}
                />
                <input
                  id="res-name"
                  type="text"
                  required
                  value={reservationForm.customerName}
                  onChange={(e) =>
                    setReservationForm({ ...reservationForm, customerName: e.target.value })
                  }
                  placeholder="Nombre para la reserva"
                  className="h-11 w-full rounded-full bg-[#EFE7D8] pr-4 pl-11 text-sm text-[#231E18] placeholder:text-[#8C8071] transition-colors duration-200 focus:bg-[#E7DCC8]"
                />
              </div>
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6C6255]">
                <Users className="h-3.5 w-3.5 text-[#8F6E24]" strokeWidth={1.5} />
                <span>¿Cuántos comensales?</span>
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {GUEST_OPTIONS.map((opt) => {
                  const selected = reservationForm.guests === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setReservationForm({ ...reservationForm, guests: opt })}
                      className={cn(
                        'h-10 cursor-pointer rounded-full px-3 text-xs font-medium transition-colors duration-200',
                        selected
                          ? 'bg-[#183526] text-[#FAF6EE]'
                          : 'bg-[#EFE7D8] text-[#574E43] hover:bg-[#E7DCC8] hover:text-[#231E18]'
                      )}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="res-occasion"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6C6255]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#8F6E24]" strokeWidth={1.5} />
                <span>Ocasión o experiencia</span>
              </label>
              <select
                id="res-occasion"
                value={reservationForm.dayOrEvent}
                onChange={(e) =>
                  setReservationForm({ ...reservationForm, dayOrEvent: e.target.value })
                }
                className="mt-1.5 h-11 w-full rounded-full bg-[#EFE7D8] px-4 text-sm text-[#231E18]"
              >
                {RESERVATION_OCCASION_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="res-time"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6C6255]"
                >
                  <Clock className="h-3.5 w-3.5 text-[#8F6E24]" strokeWidth={1.5} />
                  <span>Hora estimada</span>
                </label>
                <select
                  id="res-time"
                  value={reservationForm.time}
                  onChange={(e) =>
                    setReservationForm({ ...reservationForm, time: e.target.value })
                  }
                  className="mt-1.5 h-11 w-full rounded-full bg-[#EFE7D8] px-4 text-sm tabular-nums text-[#231E18]"
                >
                  {RESERVATION_TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot} hrs
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#6C6255]">Sector preferido</span>
                <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                  {ZONE_OPTIONS.map((zone) => {
                    const selected = reservationForm.zone === zone;
                    return (
                      <button
                        key={zone}
                        type="button"
                        onClick={() => setReservationForm({ ...reservationForm, zone })}
                        className={cn(
                          'h-11 cursor-pointer rounded-full text-xs font-medium transition-colors duration-200',
                          selected
                            ? 'bg-[#183526] text-[#FAF6EE]'
                            : 'bg-[#EFE7D8] text-[#574E43] hover:bg-[#E7DCC8] hover:text-[#231E18]'
                        )}
                      >
                        {zone}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="res-notes"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6C6255]"
              >
                <MessageSquare className="h-3.5 w-3.5 text-[#8F6E24]" strokeWidth={1.5} />
                <span>Comentarios (opcional)</span>
              </label>
              <textarea
                id="res-notes"
                rows={3}
                value={reservationForm.notes}
                onChange={(e) =>
                  setReservationForm({ ...reservationForm, notes: e.target.value })
                }
                placeholder="Ej. almuerzo familiar, mesa pet-friendly en terraza"
                className="mt-1.5 w-full resize-none rounded-2xl bg-[#EFE7D8] px-4 py-3 text-sm text-[#231E18] placeholder:text-[#8C8071] transition-colors duration-200 focus:bg-[#E7DCC8]"
              />
            </div>

            {copiedFeedback ? (
              <p className="flex items-center gap-2 rounded-2xl bg-[#183526] px-4 py-2.5 text-xs text-[#FAF6EE]">
                <Check className="h-4 w-4 shrink-0 text-[#E5CE8E]" strokeWidth={1.8} />
                <span>Mensaje copiado. Pégalo en el chat de WhatsApp para confirmar.</span>
              </p>
            ) : null}

            {reservationError ? (
              <p className="rounded-2xl bg-[#F4DFDB] px-4 py-2.5 text-xs text-[#7D2B22]">
                {reservationError}
              </p>
            ) : null}
          </form>
        </div>

        <div className="bg-[#F3ECE0] px-6 py-5">
          <Button
            type="submit"
            form="whatsapp-reservation-form"
            variant="primary"
            size="lg"
            className="w-full"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Copiar y reservar por WhatsApp</span>
          </Button>

          <a
            href={SITE_CONFIG.phoneHref}
            className="mt-3 flex w-full items-center justify-center gap-1.5 text-xs text-[#6C6255] transition-colors duration-200 hover:text-[#231E18]"
          >
            <Phone className="h-3.5 w-3.5 text-[#8F6E24]" strokeWidth={1.6} />
            <span>O llamar al {SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
