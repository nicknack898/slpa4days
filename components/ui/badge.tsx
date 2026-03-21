import { cn } from '@/lib/utils';

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span className={cn('inline-flex items-center rounded-full bg-brand-blush/30 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-foreground', className)}>
      {children}
    </span>
  );
}
