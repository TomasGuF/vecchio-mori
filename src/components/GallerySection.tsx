import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Star,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  GALLERY_SLIDES,
  MENU_CATEGORIES,
  type GallerySlide,
  type MenuCategory,
} from '@/data/menu';
import { cn } from '@/lib/utils';

interface GallerySectionProps {
  onJumpToDish: (category: MenuCategory, menuItemId: string) => void;
}

interface PlateLayout {
  gridClass: string;
  heightClass: string;
  featured?: boolean;
}

/**
 * Balanced 3-row editorial magazine spread:
 * - Desktop (12 cols): [7 + 5] -> [4 + Editorial Quote (4) + 4] -> [5 + 7]
 * - Tablet (2 cols):   [2] -> [1 + 1] -> [Quote (2)] -> [1 + 1] -> [2]
 * - Mobile (1 col):    Clean vertical lookbook cadence
 */
const PLATE_LAYOUTS: PlateLayout[] = [
  {
    gridClass: 'sm:col-span-2 lg:col-span-7',
    heightClass: 'h-[310px] sm:h-[390px] lg:h-[460px]',
    featured: true,
  },
  {
    gridClass: 'sm:col-span-1 lg:col-span-5',
    heightClass: 'h-[290px] sm:h-[350px] lg:h-[460px]',
  },
  {
    gridClass: 'sm:col-span-1 lg:col-span-4',
    heightClass: 'h-[290px] sm:h-[350px] lg:h-[360px]',
  },
  {
    gridClass: 'sm:col-span-1 lg:col-span-4',
    heightClass: 'h-[290px] sm:h-[340px] lg:h-[360px]',
  },
  {
    gridClass: 'sm:col-span-1 lg:col-span-5',
    heightClass: 'h-[290px] sm:h-[340px] lg:h-[380px]',
  },
  {
    gridClass: 'sm:col-span-2 lg:col-span-7',
    heightClass: 'h-[310px] sm:h-[380px] lg:h-[380px]',
    featured: true,
  },
];

interface GalleryPlateProps {
  slide: GallerySlide;
  index: number;
  layout: PlateLayout;
  reducedMotion: boolean;
  onSelect: (index: number) => void;
}

function GalleryPlate({
  slide,
  index,
  layout,
  reducedMotion,
  onSelect,
}: GalleryPlateProps) {
  const ordinal = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.55,
        delay: reducedMotion ? 0 : Math.min(index * 0.06, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(layout.gridClass)}
    >
      <button
        type="button"
        onClick={() => onSelect(index)}
        aria-label={`Explorar fotografía: ${slide.title}`}
        className={cn(
          'group relative block w-full cursor-pointer overflow-hidden rounded-3xl border-0 bg-[#12271C] p-0 text-left',
          'shadow-[0_26px_60px_-26px_rgba(5,14,9,0.68)] transition-shadow duration-500 hover:shadow-[0_32px_72px_-22px_rgba(4,12,8,0.82)]',
          layout.heightClass
        )}
      >
        <img
          src={slide.image}
          alt={slide.title}
          loading={index < 2 ? 'eager' : 'lazy'}
          decoding="async"
          style={
            slide.imagePosition
              ? { objectPosition: slide.imagePosition }
              : undefined
          }
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />

        {/* Whisper-soft deep cypress bottom vignette for editorial legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0D1C14]/82 via-[#102319]/16 to-transparent transition-opacity duration-500 group-hover:from-[#0D1C14]/88"
        />

        {/* Quiet top-right editorial expand affordance — dark translucent glass for reliable contrast over bright & moody photos */}
        <span
          aria-hidden="true"
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#102219]/62 text-[#FAF6EE] shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:bg-[#C9A84C] group-hover:text-[#18261E] sm:top-5 sm:right-5"
        >
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
        </span>

        {/* Bottom editorial plate caption — pure eyebrow + serif title so photography breathes cleanly */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 lg:p-7">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] tabular-nums text-[#E5CE8E]">
            <span>{ordinal}</span>
            <span className="mx-2 opacity-65">·</span>
            <span>{slide.subtitle}</span>
          </p>

          <h3
            className={cn(
              'mt-1.5 font-display font-medium leading-[1.12] text-[#FAF6EE]',
              layout.featured
                ? 'text-2xl sm:text-3xl lg:text-[34px]'
                : 'text-2xl sm:text-[26px]'
            )}
          >
            {slide.title}
          </h3>
        </div>
      </button>
    </motion.article>
  );
}

export function GallerySection({ onJumpToDish }: GallerySectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const total = GALLERY_SLIDES.length;
  const activeSlide =
    selectedIndex !== null ? GALLERY_SLIDES[selectedIndex] ?? null : null;
  const activeCategoryLabel = activeSlide
    ? (MENU_CATEGORIES.find((c) => c.id === activeSlide.category)?.label ?? '')
    : '';

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev - 1 + total) % total
    );
  }, [total]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % total));
  }, [total]);

  // Keyboard navigation & scroll lock when lightbox is open
  useEffect(() => {
    if (selectedIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const firstThree = GALLERY_SLIDES.slice(0, 3);
  const lastThree = GALLERY_SLIDES.slice(3, 6);

  return (
    <section
      id="galeria"
      className="relative -mt-px scroll-mt-20 overflow-hidden bg-[#183526] py-20 text-[#FAF6EE] lg:py-28 no-print"
    >
      {/* Velvety Tuscan olive lighting & subtle Venetian plaster texture.
          Top 180px is masked so the seam with Destacados stays 100% uniform #183526 with zero tonal step. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0px, rgba(0, 0, 0, 0.35) 110px, #000 220px, #000 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0px, rgba(0, 0, 0, 0.35) 110px, #000 220px, #000 100%)',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: [
              'radial-gradient(ellipse 56% 42% at 86% 32%, rgba(201, 168, 76, 0.1) 0%, rgba(24, 53, 38, 0) 68%)',
              'radial-gradient(ellipse 54% 46% at 10% 88%, rgba(196, 138, 76, 0.08) 0%, rgba(24, 53, 38, 0) 68%)',
              'linear-gradient(180deg, #183526 0%, #142C1F 54%, #183526 100%)',
            ].join(', '),
          }}
        />
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.036]"
          preserveAspectRatio="none"
        >
          <filter id="olive-plaster-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.78"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#olive-plaster-grain)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Minimalist Editorial Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3">
            <span
              className="italian-hairline h-[2px] w-7 shrink-0"
              aria-hidden="true"
            >
              <span className="bg-[#2FA866]" />
              <span className="bg-[#FAF6EE]" />
              <span className="bg-[#D14946]" />
            </span>
            <span className="eyebrow text-[#E5CE8E]">
              LA CASONA &amp; LA TAVOLA
            </span>
          </div>

          <h2 className="mt-3 font-display text-4xl font-light text-[#FAF6EE] sm:text-5xl">
            Mesa italiana,{' '}
            <span className="italic text-[#E5CE8E]">calidez familiar.</span>
          </h2>
        </div>

        {/* Asymmetric Editorial Magazine Lookbook */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-12 lg:gap-6">
          {/* Plates 01, 02, 03 */}
          {firstThree.map((slide, idx) => (
            <GalleryPlate
              key={slide.id}
              slide={slide}
              index={idx}
              layout={PLATE_LAYOUTS[idx]}
              reducedMotion={prefersReducedMotion}
              onSelect={setSelectedIndex}
            />
          ))}

          {/* Center Editorial Guest-Quote Plate (Row 2 center on desktop) */}
          <motion.aside
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: prefersReducedMotion ? 0 : 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col justify-between rounded-3xl bg-[#204431]/82 p-7 shadow-[0_24px_56px_-26px_rgba(4,12,8,0.58)] backdrop-blur-xs sm:col-span-2 sm:p-9 lg:col-span-4 lg:h-[360px] lg:p-8"
          >
            <div>
              <div
                className="flex items-center gap-1 text-[#E5CE8E]"
                aria-label="Valoración de 5 estrellas en Google Maps"
              >
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <Star
                    key={starIdx}
                    className="h-3.5 w-3.5 fill-current"
                    strokeWidth={1.5}
                  />
                ))}
              </div>

              <blockquote className="mt-5">
                <p className="font-display text-[22px] leading-[1.35] font-light italic text-[#FAF6EE] sm:text-2xl lg:text-[23px]">
                  “Excelente atención por su propio dueño y esposa. La comida
                  muy rica, sobre todo el Tiramisú, sinceramente uno de los más
                  ricos que he probado.”
                </p>
              </blockquote>
            </div>

            <div className="mt-6 pt-5">
              <div className="h-px w-full bg-[#FAF6EE]/12" />
              <div className="mt-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E5CE8E]">
                    Víctor David Ortiz
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#B8C9BF]">
                    Google Maps · 5★ verificado
                  </p>
                </div>

                <span
                  className="italian-hairline h-[2px] w-8 shrink-0"
                  aria-hidden="true"
                >
                  <span className="bg-[#2FA866]" />
                  <span className="bg-[#FAF6EE]" />
                  <span className="bg-[#D14946]" />
                </span>
              </div>
            </div>
          </motion.aside>

          {/* Plates 04, 05, 06 */}
          {lastThree.map((slide, offsetIdx) => {
            const idx = offsetIdx + 3;
            return (
              <GalleryPlate
                key={slide.id}
                slide={slide}
                index={idx}
                layout={PLATE_LAYOUTS[idx]}
                reducedMotion={prefersReducedMotion}
                onSelect={setSelectedIndex}
              />
            );
          })}
        </div>
      </div>

      {/* Editorial Lightbox Modal */}
      <AnimatePresence>
        {activeSlide && selectedIndex !== null ? (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeSlide.title}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1710]/82 p-4 backdrop-blur-md sm:p-6 lg:p-10"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 14 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 10 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90svh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-3xl bg-[#162F22] text-[#FAF6EE] shadow-[0_38px_96px_-20px_rgba(0,0,0,0.75)] lg:grid-cols-12 lg:overflow-hidden"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={closeModal}
                aria-label="Cerrar galería"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#102219]/75 text-[#FAF6EE] backdrop-blur-md transition-colors duration-200 hover:bg-[#C9A84C] hover:text-[#18261E]"
              >
                <X className="h-4 w-4" strokeWidth={1.8} />
              </button>

              {/* Left: High-res photography */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F2117] lg:col-span-7 lg:aspect-auto lg:min-h-[520px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeSlide.id}
                    src={activeSlide.image}
                    alt={activeSlide.title}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.26 }}
                    style={
                      activeSlide.imagePosition
                        ? { objectPosition: activeSlide.imagePosition }
                        : undefined
                    }
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>

              {/* Right: Editorial story, guest quote & CTA */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-9">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] tabular-nums text-[#E5CE8E]">
                    <span>
                      {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                      {String(total).padStart(2, '0')}
                    </span>
                    {activeCategoryLabel ? (
                      <>
                        <span className="mx-2 opacity-60">·</span>
                        <span>{activeCategoryLabel}</span>
                      </>
                    ) : null}
                  </p>

                  <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#FAF6EE] sm:text-4xl">
                    {activeSlide.title}
                  </h3>

                  <p className="mt-3.5 text-sm leading-relaxed text-[#D4DFD8]">
                    {activeSlide.description}
                  </p>

                  {activeSlide.reviewQuote ? (
                    <blockquote className="mt-6 rounded-2xl bg-[#1F4130]/78 p-5">
                      <p className="font-display text-lg leading-snug italic text-[#FAF6EE]">
                        {activeSlide.reviewQuote}
                      </p>
                      {activeSlide.reviewAuthor ? (
                        <footer className="mt-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#E5CE8E]">
                          {activeSlide.reviewAuthor}
                        </footer>
                      ) : null}
                    </blockquote>
                  ) : null}

                  <div className="mt-7">
                    <Button
                      variant="heroLight"
                      size="lg"
                      onClick={() => {
                        const { category, menuItemId } = activeSlide;
                        closeModal();
                        onJumpToDish(category, menuItemId);
                      }}
                    >
                      <span>Ver en la carta</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        strokeWidth={1.7}
                      />
                    </Button>
                  </div>
                </div>

                {/* Lightbox Prev / Next controls */}
                <div className="mt-8 flex items-center justify-between pt-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Fotografía anterior"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#224633] text-[#FAF6EE] transition-colors duration-200 hover:bg-[#C9A84C] hover:text-[#18261E]"
                    >
                      <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Siguiente fotografía"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#224633] text-[#FAF6EE] transition-colors duration-200 hover:bg-[#C9A84C] hover:text-[#18261E]"
                    >
                      <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                    </button>
                  </div>

                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#A8BCB0]">
                    {activeSlide.subtitle}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
