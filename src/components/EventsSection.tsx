import { useMemo } from 'react';
import { ArrowRight, ArrowUpRight, CalendarCheck } from 'lucide-react';
import { SectionEyebrow } from '@/components/ui/badge';
import { InstagramIcon } from '@/components/ui/brand-icons';
import { Button, ButtonLink } from '@/components/ui/button';
import {
  CircularTestimonials,
  type Testimonial,
} from '@/components/ui/circular-testimonials';
import { SITE_CONFIG } from '@/data/config';
import { EXPERIENCES, type RestaurantExperience } from '@/data/events';

interface EventsSectionProps {
  onReserveExperience: (experience: RestaurantExperience) => void;
}

export function EventsSection({ onReserveExperience }: EventsSectionProps) {
  const experienceSlides = useMemo<Testimonial[]>(
    () =>
      EXPERIENCES.map((exp) => ({
        id: exp.id,
        name: exp.title,
        designation: `${exp.dateBadge} · ${exp.time}`,
        quote: exp.caption,
        src: exp.image,
        objectPosition: exp.imagePosition,
      })),
    []
  );

  return (
    <section
      id="experiencias"
      className="scroll-mt-20 overflow-hidden bg-[#F6F0E4] py-20 text-[#231E18] lg:py-28 no-print"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <SectionEyebrow>EXPERIENCIAS</SectionEyebrow>
            <h2 className="mt-3 font-display text-4xl font-light text-[#231E18] sm:text-5xl">
              Noches de terraza,{' '}
              <span className="italic text-[#8F6E24]">música y tradición.</span>
            </h2>
          </div>

          <ButtonLink
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noreferrer"
            variant="linen"
            size="sm"
          >
            <InstagramIcon className="h-3.5 w-3.5" />
            <span>{SITE_CONFIG.instagramHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </ButtonLink>
        </div>

        <div className="mt-10 sm:mt-14">
          <CircularTestimonials
            testimonials={experienceSlides}
            autoplay={true}
            autoplayIntervalMs={6500}
            showCounter={false}
            hideMobileArrows={true}
            ariaLabel={`Experiencias en ${SITE_CONFIG.brandName}`}
            prevLabel="Experiencia anterior"
            nextLabel="Siguiente experiencia"
            colors={{
              name: '#231E18',
              designation: '#8F6E24',
              testimony: '#574E43',
              arrowBackground: '#EAE0CE',
              arrowForeground: '#231E18',
              arrowHoverBackground: '#183526',
              arrowHoverForeground: '#FAF6EE',
            }}
            renderActions={(_item, index) => {
              const exp = EXPERIENCES[index];
              if (!exp) return null;
              return (
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => onReserveExperience(exp)}
                >
                  <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
                  <span>Reservar mesa</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.7}
                  />
                </Button>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
}
