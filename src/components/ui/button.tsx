import { cva, type VariantProps } from 'class-variance-authority';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/**
 * Borderless warm Italian Flow Hover pill button system:
 * - Zero borders anywhere — depth achieved purely through noble Mediterranean tones and soft shadows.
 * - Deep Tuscan Olive (#183526), Sunlit Travertine Linen (#EAE0CE), Antique Gold (#C9A84C) & Alabaster (#FBF8F2).
 */
const buttonVariants = cva(
  [
    'group relative isolate z-0 inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full border-0',
    'font-sans font-medium whitespace-nowrap select-none',
    'transition-[transform,scale,color,background-color,box-shadow] duration-500',
    'before:pointer-events-none before:absolute before:inset-0 before:-z-10',
    'before:translate-x-[150%] before:translate-y-[150%] before:scale-[2.5] before:rounded-[100%]',
    'before:transition-transform before:duration-700 before:ease-out before:content-[""]',
    'hover:scale-[1.03] hover:before:translate-x-[0%] hover:before:translate-y-[0%] active:scale-95',
    'disabled:pointer-events-none disabled:opacity-45 disabled:hover:scale-100 disabled:before:hidden',
    'motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:before:transition-none',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ].join(' '),
  {
    variants: {
      variant: {
        // Primary Tuscan Olive pill -> Warm Antique Gold flood
        primary:
          'bg-[#183526] font-medium text-[#FAF6EE] shadow-[0_10px_24px_-12px_rgba(24,53,38,0.45)] before:bg-[#C9A84C] hover:text-[#1F1A14]',
        // Warm Sunlit Linen pill -> Tuscan Olive flood
        linen:
          'bg-[#EAE0CE] text-[#231E18] before:bg-[#183526] hover:text-[#FAF6EE]',
        // Pure Alabaster floating pill -> Tuscan Olive flood
        alabaster:
          'bg-[#FBF8F2] text-[#231E18] shadow-[0_12px_30px_-16px_rgba(45,35,22,0.18)] before:bg-[#183526] hover:text-[#FAF6EE]',
        // Luminous Hero primary ivory pill -> Warm Gold flood
        heroLight:
          'bg-[#FAF6EE] font-semibold text-[#231E18] shadow-[0_14px_32px_-12px_rgba(20,14,8,0.4)] before:bg-[#E5CE8E] hover:text-[#1F1A14]',
        // Translucent frosted warm pill over Hero video (ZERO border)
        heroGhost:
          'bg-[#FAF6EE]/18 text-[#FAF6EE] backdrop-blur-md before:bg-[#FAF6EE] hover:text-[#231E18]',
        // Footer / Olive section soft tonal pill -> Antique Gold flood
        forestSurface:
          'bg-[#224633] text-[#FAF6EE] before:bg-[#C9A84C] hover:text-[#1F1A14]',
        // Circular warm icon buttons (ZERO border)
        iconLight:
          'bg-[#EAE0CE] text-[#231E18] before:bg-[#183526] hover:scale-105 hover:text-[#FAF6EE]',
        iconHero:
          'bg-[#FAF6EE]/16 text-[#FAF6EE] backdrop-blur-md before:bg-[#FAF6EE] hover:scale-105 hover:text-[#231E18]',
      },
      size: {
        sm: 'h-9 px-4 text-xs tracking-[0.04em]',
        default: 'h-11 px-5 text-sm',
        lg: 'h-12 px-7 text-sm',
        icon: 'h-10 w-10 p-0',
        'icon-sm': 'h-8 w-8 p-0',
        'icon-lg': 'h-12 w-12 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof buttonVariants>;

export function ButtonLink({ className, variant, size, ...props }: ButtonLinkProps) {
  return (
    <a className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}
