import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Testimonial {
  id?: string;
  quote: string;
  name: string;
  designation: string;
  src: string;
  badge?: string;
  highlight?: string;
  objectPosition?: string;
}

export interface CircularTestimonialsColors {
  name?: string;
  designation?: string;
  testimony?: string;
  badgeBackground?: string;
  badgeForeground?: string;
  highlight?: string;
  arrowBackground?: string;
  arrowForeground?: string;
  arrowHoverBackground?: string;
  arrowHoverForeground?: string;
}

export interface CircularTestimonialsFontSizes {
  name?: string;
  designation?: string;
  quote?: string;
}

export interface CircularTestimonialsProps {
  testimonials: Testimonial[];
  autoplay?: boolean;
  autoplayIntervalMs?: number;
  showCounter?: boolean;
  hideMobileArrows?: boolean;
  colors?: CircularTestimonialsColors;
  fontSizes?: CircularTestimonialsFontSizes;
  className?: string;
  ariaLabel?: string;
  prevLabel?: string;
  nextLabel?: string;
  onActiveChange?: (index: number) => void;
  renderActions?: (item: Testimonial, index: number) => React.ReactNode;
}

function calculateGap(containerWidth: number) {
  if (containerWidth <= 320) return 38;
  if (containerWidth < 400) {
    return Math.round(38 + ((containerWidth - 320) / 80) * 24);
  }
  if (containerWidth < 520) {
    return Math.round(62 + ((containerWidth - 400) / 120) * 22);
  }
  return Math.min(92, Math.round(84 + (containerWidth - 520) * 0.04));
}

export const CircularTestimonials = ({
  testimonials,
  autoplay = true,
  autoplayIntervalMs = 6000,
  showCounter = false,
  hideMobileArrows = true,
  colors = {},
  fontSizes = {},
  className,
  ariaLabel = 'Carrusel de experiencias',
  prevLabel = 'Ver experiencia anterior',
  nextLabel = 'Ver siguiente experiencia',
  onActiveChange,
  renderActions,
}: CircularTestimonialsProps) => {
  const prefersReducedMotion = useReducedMotion();

  const colorName = colors.name ?? '#231E18';
  const colorDesignation = colors.designation ?? '#8F6E24';
  const colorTestimony = colors.testimony ?? '#574E43';
  const colorBadgeBg = colors.badgeBackground ?? '#EFE7D8';
  const colorBadgeFg = colors.badgeForeground ?? '#183526';
  const colorHighlight = colors.highlight ?? '#8C8071';
  const colorArrowBg = colors.arrowBackground ?? '#EAE0CE';
  const colorArrowFg = colors.arrowForeground ?? '#231E18';
  const colorArrowHoverBg = colors.arrowHoverBackground ?? '#183526';
  const colorArrowHoverFg = colors.arrowHoverForeground ?? '#FAF6EE';

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPrev, setHoverPrev] = useState(false);
  const [hoverNext, setHoverNext] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [containerWidth, setContainerWidth] = useState(400);

  const rootRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const total = testimonials.length;
  const safeActiveIndex = total > 0 ? activeIndex % total : 0;
  const activeItem = useMemo(
    () => testimonials[safeActiveIndex],
    [safeActiveIndex, testimonials]
  );

  // Track container width for responsive 3D fan spacing
  useEffect(() => {
    const el = imageContainerRef.current;
    if (!el) return;

    const updateWidth = () => {
      if (imageContainerRef.current) {
        setContainerWidth(imageContainerRef.current.offsetWidth);
      }
    };

    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateWidth);
      ro.observe(el);
      return () => ro.disconnect();
    }

    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  // Only autoplay while in viewport
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const selectIndex = useCallback(
    (nextIdx: number, manual = true) => {
      if (total <= 0) return;
      const normalized = ((nextIdx % total) + total) % total;
      setActiveIndex(normalized);
      if (manual) setHasInteracted(true);
      onActiveChange?.(normalized);
    },
    [onActiveChange, total]
  );

  const handleNext = useCallback(() => {
    selectIndex(safeActiveIndex + 1, true);
  }, [safeActiveIndex, selectIndex]);

  const handlePrev = useCallback(() => {
    selectIndex(safeActiveIndex - 1, true);
  }, [safeActiveIndex, selectIndex]);

  // Gentle autoplay that pauses on hover, off-screen, reduced motion, or after manual click
  useEffect(() => {
    if (
      !autoplay ||
      prefersReducedMotion ||
      hasInteracted ||
      isHovering ||
      !isVisible ||
      total <= 1
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % total;
        onActiveChange?.(next);
        return next;
      });
    }, autoplayIntervalMs);

    return () => window.clearInterval(timer);
  }, [
    autoplay,
    autoplayIntervalMs,
    hasInteracted,
    isHovering,
    isVisible,
    onActiveChange,
    prefersReducedMotion,
    total,
  ]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    },
    [handleNext, handlePrev]
  );

  // Mobile horizontal swipe on card deck
  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const touch = e.touches[0];
      if (!touch) return;
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    },
    []
  );

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      const touch = e.changedTouches[0];
      if (!start || !touch) return;

      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        if (dx < 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }
    },
    [handleNext, handlePrev]
  );

  function getImageStyle(index: number): React.CSSProperties {
    const gap = calculateGap(containerWidth);
    const maxStickUp = Math.round(gap * 0.68);
    const isActive = index === safeActiveIndex;
    const isLeft = (safeActiveIndex - 1 + total) % total === index;
    const isRight = (safeActiveIndex + 1) % total === index;
    const transition = prefersReducedMotion
      ? 'opacity 0.25s ease'
      : 'all 0.8s cubic-bezier(.4,2,.3,1)';

    if (isActive) {
      return {
        zIndex: 3,
        opacity: 1,
        pointerEvents: 'auto',
        filter: 'brightness(1)',
        transform: 'translateX(0px) translateY(0px) scale(1) rotateY(0deg)',
        transition,
      };
    }
    if (isLeft) {
      return {
        zIndex: 2,
        opacity: 0.92,
        pointerEvents: 'auto',
        filter: 'brightness(0.86) saturate(0.92)',
        transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(15deg)`,
        transition,
      };
    }
    if (isRight) {
      return {
        zIndex: 2,
        opacity: 0.92,
        pointerEvents: 'auto',
        filter: 'brightness(0.86) saturate(0.92)',
        transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(-15deg)`,
        transition,
      };
    }
    return {
      zIndex: 1,
      opacity: 0,
      pointerEvents: 'none',
      transform: 'translateX(0px) translateY(-20px) scale(0.78) rotateY(0deg)',
      transition,
    };
  }

  const quoteVariants = {
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 },
  };

  if (!activeItem) return null;

  const counterLabel = `${String(safeActiveIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className={cn('w-full outline-none', className)}
    >
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-12 lg:gap-16">
        {/* Left: 3D tilted circular card stack + centered pagination dots right beneath the images */}
        <div className="md:col-span-6">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="touch-pan-y px-8 pt-10 sm:px-14 sm:pt-12 md:px-10 lg:px-12"
          >
            <div
              ref={imageContainerRef}
              className="relative mx-auto h-[19.5rem] w-full max-w-[390px] [perspective:1100px] sm:h-[22.5rem] lg:h-[24.5rem]"
            >
              {testimonials.map((item, index) => {
                const isActive = index === safeActiveIndex;
                return (
                  <button
                    key={item.id ?? item.src}
                    type="button"
                    onClick={() => {
                      if (!isActive) selectIndex(index, true);
                    }}
                    aria-label={
                      isActive ? item.name : `Seleccionar ${item.name}`
                    }
                    aria-current={isActive ? 'true' : undefined}
                    data-index={index}
                    style={getImageStyle(index)}
                    className={cn(
                      'absolute inset-0 block h-full w-full overflow-hidden rounded-3xl border-0 bg-[#EAE0CE] p-0 text-left',
                      isActive
                        ? 'cursor-default shadow-[0_26px_56px_-20px_rgba(38,26,14,0.3)]'
                        : 'cursor-pointer shadow-[0_16px_36px_-18px_rgba(38,26,14,0.22)] hover:brightness-95'
                    )}
                  >
                    <img
                      src={item.src}
                      alt={item.name}
                      draggable={false}
                      loading="eager"
                      decoding="async"
                      style={
                        item.objectPosition
                          ? { objectPosition: item.objectPosition }
                          : undefined
                      }
                      className="h-full w-full object-cover select-none"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pagination indicators directly below the photography stack */}
          <div
            className="mt-5 flex items-center justify-center gap-2 sm:mt-6"
            role="tablist"
            aria-label="Seleccionar experiencia"
          >
            {testimonials.map((item, idx) => {
              const isActive = idx === safeActiveIndex;
              return (
                <button
                  key={item.id ?? idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Ver ${item.name}`}
                  onClick={() => selectIndex(idx, true)}
                  className="flex cursor-pointer items-center justify-center py-2"
                >
                  <span
                    className={cn(
                      'block h-1.5 rounded-full transition-[width,background-color] duration-300',
                      isActive
                        ? 'w-7 bg-[#183526]'
                        : 'w-1.5 bg-[#231E18]/22 hover:bg-[#8F6E24]/60'
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Minimalist editorial storytelling & quiet navigation */}
        <div className="flex flex-col justify-between md:col-span-6 md:min-h-[22.5rem] md:py-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id ?? safeActiveIndex}
              variants={quoteVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <div className="flex flex-wrap items-center gap-2.5">
                {activeItem.badge ? (
                  <span
                    className="inline-flex items-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em]"
                    style={{
                      backgroundColor: colorBadgeBg,
                      color: colorBadgeFg,
                    }}
                  >
                    {activeItem.badge}
                  </span>
                ) : null}

                <p
                  className="text-[11px] font-medium uppercase tracking-[0.22em] tabular-nums"
                  style={{
                    color: colorDesignation,
                    fontSize: fontSizes.designation,
                  }}
                >
                  {activeItem.designation}
                </p>
              </div>

              <h3
                className="mt-3 font-display text-3xl font-medium leading-[1.12] sm:text-4xl lg:text-[2.6rem]"
                style={{
                  color: colorName,
                  fontSize: fontSizes.name,
                }}
              >
                {activeItem.name}
              </h3>

              <motion.p
                className="mt-4 max-w-lg text-[15px] leading-[1.78] sm:text-base"
                style={{
                  color: colorTestimony,
                  fontSize: fontSizes.quote,
                }}
              >
                {prefersReducedMotion
                  ? activeItem.quote
                  : activeItem.quote.split(' ').map((word, i) => (
                      <motion.span
                        key={`${safeActiveIndex}-${i}`}
                        initial={{
                          filter: 'blur(8px)',
                          opacity: 0,
                          y: 4,
                        }}
                        animate={{
                          filter: 'blur(0px)',
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          duration: 0.22,
                          ease: 'easeInOut',
                          delay: 0.02 * i,
                        }}
                        className="inline-block"
                      >
                        {word}&nbsp;
                      </motion.span>
                    ))}
              </motion.p>

              {activeItem.highlight ? (
                <p
                  className="mt-3.5 text-xs tracking-[0.04em]"
                  style={{ color: colorHighlight }}
                >
                  {activeItem.highlight}
                </p>
              ) : null}

              {renderActions ? (
                <div className="mt-7">
                  {renderActions(activeItem, safeActiveIndex)}
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>

          {/* Desktop subtle arrow controls (hidden on mobile where swipe + dots below images take over) */}
          <div
            className={cn(
              'items-center gap-3 pt-1 md:mt-9',
              hideMobileArrows && !showCounter
                ? 'hidden md:flex'
                : 'mt-7 flex justify-between'
            )}
          >
            <div
              className={cn(
                'items-center gap-2.5',
                hideMobileArrows ? 'hidden md:flex' : 'flex'
              )}
            >
              <button
                type="button"
                onClick={handlePrev}
                onMouseEnter={() => setHoverPrev(true)}
                onMouseLeave={() => setHoverPrev(false)}
                aria-label={prevLabel}
                style={{
                  backgroundColor: hoverPrev ? colorArrowHoverBg : colorArrowBg,
                  color: hoverPrev ? colorArrowHoverFg : colorArrowFg,
                }}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-0 transition-[background-color,color,transform] duration-300 hover:scale-105 active:scale-95"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
              </button>

              <button
                type="button"
                onClick={handleNext}
                onMouseEnter={() => setHoverNext(true)}
                onMouseLeave={() => setHoverNext(false)}
                aria-label={nextLabel}
                style={{
                  backgroundColor: hoverNext ? colorArrowHoverBg : colorArrowBg,
                  color: hoverNext ? colorArrowHoverFg : colorArrowFg,
                }}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-0 transition-[background-color,color,transform] duration-300 hover:scale-105 active:scale-95"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
              </button>
            </div>

            {showCounter ? (
              <span className="text-xs font-medium tracking-[0.2em] tabular-nums text-[#8C8071]">
                {counterLabel}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CircularTestimonials;
