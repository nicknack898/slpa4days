import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: 'default' | 'secondary' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
};

export function Button({ asChild, className, variant = 'default', size = 'default', ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      className={cn(
        'focus-ring inline-flex items-center justify-center rounded-full font-medium transition-all disabled:pointer-events-none disabled:opacity-50',
        variant === 'default' && 'bg-foreground text-white hover:bg-brand-denim hover:text-foreground',
        variant === 'secondary' && 'bg-brand-lavender text-foreground hover:bg-brand-denim/70',
        variant === 'outline' && 'border border-border bg-white text-foreground hover:bg-muted',
        variant === 'ghost' && 'text-foreground hover:bg-muted',
        size === 'default' && 'h-11 px-5 text-sm',
        size === 'sm' && 'h-9 px-4 text-sm',
        size === 'lg' && 'h-12 px-6 text-base',
        className
      )}
      {...props}
    />
  );
}
