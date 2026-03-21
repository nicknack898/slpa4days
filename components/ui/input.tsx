import * as React from 'react';
import { cn } from '@/lib/utils';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn('focus-ring h-11 w-full rounded-full border border-border bg-white px-4 text-sm placeholder:text-foreground/50', className)}
      {...props}
    />
  )
);

Input.displayName = 'Input';
