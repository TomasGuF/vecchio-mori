import { ArrowDown, ArrowRight, CalendarCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button, ButtonLink } from '@/components/ui/button';
import { SITE_CONFIG } from '@/data/config';
import { isModifiedClick } from '@/utils/navigation';

interface HeroProps {
  onOpenReservation: () => void;
  onOpenCarta: () => void;
}

const HERO_VIDEOS = ['/videos/hero-pasta.mp4', '/videos/hero-pizza.mp4'] as const;
const HERO_POSTER = '/images/posters/hero-pasta-poster.jpg';
const SCENE_DURATION_MS = 9000;

export function Hero({ onOpenReservation, onOpenCarta }: HeroProps) {
  const [activeVideo, setActiveVideo] = useState(0);
  const [loadSecondVideo, setLoadSecondVideo] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Pause hero videos when scrolled completely out of view (saves GPU & bandwidth)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Defer second hero video fetch so initial bandwidth goes 100% to hero-pasta + LCP
  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setTimeout(() => setLoadSecondVideo(true), 4000);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  // Automatic, silent cross-fade between handmade fresh pasta and stone-oven artisan pizza
  useEffect(() => {
    if (reducedMotion || !isVisible) return;
    const timer = window.setInterval(() => {
      setActiveVideo((curr) => (curr + 1) % HERO_VIDEOS.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [reducedMotion, isVisible]);

  useEffect(() => {
    if (reducedMotion) return;
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (isVisible && idx === activeVideo) {
        void vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [activeVideo, reducedMotion, isVisible, loadSecondVideo]);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative flex min-h-[96svh] flex-col items-center justify-center overflow-hidden bg-[#F6F0E4] pt-24 pb-28 text-[#FAF6EE] sm:pt-28 sm:pb-32 no-print"
    >
      {/* Real HD Italian kitchen footage dissolving smoothly & softly blurred into La Casona (#F6F0E4) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, #000 0%, #000 62%, rgba(0, 0, 0, 0.54) 80%, rgba(0, 0, 0, 0) 97%)',
            maskImage:
              'linear-gradient(to bottom, #000 0%, #000 62%, rgba(0, 0, 0, 0.54) 80%, rgba(0, 0, 0, 0) 97%)',
          }}
        >
          <img
            src={HERO_POSTER}
            alt=""
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover object-center"
          />

          {!reducedMotion
            ? HERO_VIDEOS.map((src, idx) => {
                if (idx === 1 && !loadSecondVideo) return null;
                return (
                  <video
                    key={src}
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={src}
                    poster={idx === 0 ? HERO_POSTER : undefined}
                    autoPlay={idx === 0}
                    muted
                    loop
                    playsInline
                    preload={idx === 0 ? 'auto' : 'metadata'}
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[2000ms] ease-in-out ${
                      activeVideo === idx ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                );
              })
            : null}
        </div>

        {/* Progressive optical blur feather at the lower edge so the kitchen video melts softly */}
        <div
          className="absolute inset-x-0 bottom-0 h-[36vh]"
          style={{
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.55) 48%, #000 84%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.55) 48%, #000 84%)',
          }}
        />

        {/* Warm espresso-amber veil opacifying gently into La Casona sunlit travertine (#F6F0E4) */}
        <div
          className="absolute inset-0"
          style={{
            background: [
              'radial-gradient(ellipse 62% 48% at 50% 42%, rgba(44, 31, 19, 0.42) 0%, rgba(38, 27, 17, 0.2) 60%, rgba(38, 27, 17, 0) 100%)',
              'linear-gradient(to bottom, rgba(36, 26, 17, 0.42) 0%, rgba(40, 29, 19, 0.16) 28%, rgba(46, 33, 21, 0.14) 56%, rgba(246, 240, 228, 0.36) 74%, rgba(246, 240, 228, 0.84) 89%, #F6F0E4 97%, #F6F0E4 100%)',
            ].join(', '),
          }}
        />
      </div>

      {/* Serene, uncluttered minimalist Italian hero (zero redundant text, zero unnecessary pills) */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-5 text-center sm:px-8">
        <h1
          className="flex w-full flex-col items-center"
          aria-label="Vecchio Mori — Ristorante & Cafetería · Limache"
        >
          <img
            src="/images/logo-vecchio-mori.png"
            alt="Vecchio Mori Ristorante"
            fetchPriority="high"
            decoding="sync"
            className="h-auto w-full max-w-[310px] select-none drop-shadow-[0_10px_28px_rgba(32,22,12,0.55)] sm:max-w-[430px] lg:max-w-[500px]"
          />
          <span className="sr-only">
            Vecchio Mori — Ristorante &amp; Cafetería · Limache
          </span>
        </h1>

        <p className="mt-5 font-display text-xl font-normal italic tracking-[0.02em] text-[#FAF6EE]/95 drop-shadow-[0_2px_12px_rgba(32,22,12,0.55)] sm:text-2xl">
          Tradición familiar italiana · {SITE_CONFIG.shortAddress}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:mt-9">
          <ButtonLink
            href="/carta"
            variant="heroLight"
            size="lg"
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onOpenCarta();
            }}
          >
            <span>Ver carta</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.7}
            />
          </ButtonLink>

          <Button
            variant="heroGhost"
            size="lg"
            onClick={onOpenReservation}
          >
            <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
            <span>Reservar mesa</span>
          </Button>
        </div>
      </div>

      {/* Whisper-subtle scroll cue sitting softly inside the warm sunlit melt */}
      <ButtonLink
        href="#preludio"
        variant="iconLight"
        size="icon"
        aria-label="Descubrir los destacados"
        className="absolute bottom-8 z-10 bg-[#FBF8F2]/85 text-[#231E18] shadow-[0_8px_22px_-8px_rgba(45,35,22,0.22)] backdrop-blur-sm"
      >
        <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
      </ButtonLink>
    </section>
  );
}
