import { WhatsAppIcon } from '@/components/ui/brand-icons';
import { ButtonLink } from '@/components/ui/button';
import { SITE_CONFIG } from '@/data/config';

export function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6 no-print">
      <ButtonLink
        href={SITE_CONFIG.whatsappReservationUrl}
        target="_blank"
        rel="noreferrer"
        variant="primary"
        size="icon-lg"
        aria-label={`Reservar por WhatsApp en ${SITE_CONFIG.brandName}`}
        title={`Reservas WhatsApp · ${SITE_CONFIG.brandName}`}
        className="shadow-[0_14px_30px_-10px_rgba(24,53,38,0.45)]"
      >
        <WhatsAppIcon className="h-5 w-5" />
      </ButtonLink>
    </div>
  );
}
