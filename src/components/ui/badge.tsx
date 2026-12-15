import { cn } from '@/lib/utils';

export function SectionEyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('inline-flex items-center gap-3', className)}>
      <span
        className="italian-hairline h-[2px] w-7 shrink-0"
        aria-hidden="true"
      >
        <span className="bg-[#186B3E]" />
        <span className="bg-[#E5DEC9]" />
        <span className="bg-[#B82927]" />
      </span>
      <span className="eyebrow text-[#8F6E24]">{children}</span>
    </div>
  );
}
