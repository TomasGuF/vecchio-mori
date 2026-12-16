import { SITE_CONFIG } from '@/data/config';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'nav' | 'hero' | 'cover' | 'footer';
  className?: string;
}

/**
 * Crisp typographic Italian ristorante crest logo driven by SITE_CONFIG.brandName,
 * eliminating raster blur and making rebranding instantaneous for any client.
 */
export function BrandLogo({
  variant = 'light',
  size = 'nav',
  className,
}: BrandLogoProps) {
  const isLight = variant === 'light';

  const sizeStyles = {
    nav: {
      title: 'text-[22px] sm:text-[24px] leading-none',
      bar: 'mt-1 h-[2px] w-14',
      sub: 'mt-1 text-[8px] tracking-[0.34em]',
    },
    hero: {
      title: 'text-[54px] sm:text-[78px] lg:text-[92px] leading-[0.95]',
      bar: 'mt-3.5 h-[2.5px] w-32 sm:w-44',
      sub: 'mt-3 text-[11px] sm:text-[13px] tracking-[0.42em]',
    },
    cover: {
      title: 'text-[40px] sm:text-[46px] leading-[0.98]',
      bar: 'mt-2.5 h-[2px] w-24 sm:w-28',
      sub: 'mt-2 text-[9px] sm:text-[10px] tracking-[0.38em]',
    },
    footer: {
      title: 'text-[38px] sm:text-[44px] leading-none',
      bar: 'mt-2.5 h-[2px] w-24',
      sub: 'mt-2 text-[9px] sm:text-[10px] tracking-[0.38em]',
    },
  }[size];

  return (
    <span
      className={cn(
        'inline-flex flex-col items-center select-none',
        className
      )}
    >
      <span
        className={cn(
          'font-display font-medium italic tracking-[0.01em]',
          sizeStyles.title,
          isLight
            ? 'text-[#FAF6EE] drop-shadow-[0_6px_20px_rgba(16,10,5,0.45)]'
            : 'text-[#231E18]'
        )}
      >
        {SITE_CONFIG.brandName}
      </span>

      <span
        className={cn('italian-hairline shrink-0', sizeStyles.bar)}
        aria-hidden="true"
      >
        <span className={isLight ? 'bg-[#28965A]' : 'bg-[#186B3E]'} />
        <span className={isLight ? 'bg-[#FAF6EE]' : 'bg-[#E5DEC9]'} />
        <span className={isLight ? 'bg-[#CF3C39]' : 'bg-[#B82927]'} />
      </span>

      <span
        className={cn(
          'font-heritage uppercase',
          sizeStyles.sub,
          isLight ? 'text-[#E5CE8E]' : 'text-[#6C6255]'
        )}
      >
        RISTORANTE
      </span>
    </span>
  );
}
