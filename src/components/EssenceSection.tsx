import { ChevronDown } from 'lucide-react';
import { SectionEyebrow } from '@/components/ui/badge';
import { SITE_CONFIG } from '@/data/config';

export function EssenceSection() {
  return (
    <section
      id="preludio"
      aria-label="Introducción a los platos destacados"
      className="relative -mt-px overflow-hidden bg-[#F6F0E4] pt-16 pb-24 text-[#231E18] sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 no-print"
    >
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 text-center sm:px-8">
        <SectionEyebrow>LOS DESTACADOS</SectionEyebrow>

        {/* Minimalist Milan-editorial typography with authentic Italian kitchen vignettes woven inline */}
        <h2 className="mt-6 flex flex-col items-center gap-y-2.5 font-display text-[34px] font-light leading-[1.18] tracking-[-0.01em] text-[#231E18] sm:gap-y-3.5 sm:text-5xl lg:gap-y-4 lg:text-[66px]">
          <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-4">
            <span>Seis recetas</span>
            <span className="inline-block h-[38px] w-[84px] overflow-hidden rounded-full bg-[#EAE0CE] align-middle shadow-[0_14px_30px_-12px_rgba(45,32,16,0.28)] sm:h-[54px] sm:w-[126px] lg:h-[64px] lg:w-[160px]">
              <img
                src="/images/real/pasta-artesanal-real.jpg"
                alt="Pasta fresca artesanal hecha a mano"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-108"
              />
            </span>
            <span className="italic text-[#8F6E24]">italianas</span>
          </span>
          <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-4">
            <span>que definen</span>
            <span className="inline-block h-[38px] w-[84px] overflow-hidden rounded-full bg-[#EAE0CE] align-middle shadow-[0_14px_30px_-12px_rgba(45,32,16,0.28)] sm:h-[54px] sm:w-[126px] lg:h-[64px] lg:w-[160px]">
              <img
                src="/images/real/mesa-italiana-real.jpg"
                alt="Mesa italiana con pastas frescas y pizzas artesanales sobre mantel de lino"
                loading="lazy"
                className="h-full w-full object-cover object-[50%_34%] transition-transform duration-700 ease-out hover:scale-108"
              />
            </span>
            <span>nuestra mesa.</span>
          </span>
        </h2>

        <p className="mt-6 max-w-md text-xs tracking-[0.04em] text-[#6C6255] sm:text-[13px]">
          Elegidos con 5 estrellas por quienes nos visitan en {SITE_CONFIG.city}
        </p>

        {/* Quiet golden thread leading the eye straight into the celeste Destacados showcase */}
        <a
          href="#destacados"
          aria-label="Ir a platos destacados"
          className="group mt-8 inline-flex flex-col items-center gap-1.5 text-[#8F6E24] transition-opacity duration-200 hover:opacity-80"
        >
          <span className="block h-10 w-px bg-linear-to-b from-[#B89038]/75 to-[#B89038]/15" />
          <ChevronDown
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
            strokeWidth={1.6}
          />
        </a>
      </div>

      {/* Silky sunlit cloud-mist bottom bridge melting #F6F0E4 gently into Destacados (#F4F7FA) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent via-[#F5F4F0]/72 to-[#F4F7FA]"
      />
    </section>
  );
}
