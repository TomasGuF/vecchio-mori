import { GoogleMapsIcon, InstagramIcon, WhatsAppIcon } from '@/components/ui/brand-icons';
import { ButtonLink } from '@/components/ui/button';
import { SITE_CONFIG } from '@/data/config';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-linear-to-b from-[#1A3929] to-[#142D20] py-16 text-[#FAF6EE] lg:py-20 no-print">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 text-center sm:px-8">
        <img
          src="/images/logo-vecchio-mori.png"
          alt="Vecchio Mori — Ristorante & Cafetería"
          className="h-18 w-auto sm:h-22"
        />

        <p className="mt-5 text-xs uppercase tracking-[0.22em] text-[#D8D1C2]">
          {SITE_CONFIG.subtitle} · {SITE_CONFIG.shortAddress}
        </p>

        <nav
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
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

        <p className="mt-10 text-xs text-[#B6C5BC]">
          © {CURRENT_YEAR} {SITE_CONFIG.brandName} · {SITE_CONFIG.shortAddress}
        </p>
      </div>
    </footer>
  );
}
