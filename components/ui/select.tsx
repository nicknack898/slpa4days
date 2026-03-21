import * as React from 'react';
import { cn } from '@/lib/utils';

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, ...props }, ref) => (
    <select
      ref={ref}
      className={cn('focus-ring h-11 w-full rounded-full border border-border bg-white px-4 text-sm', className)}
      {...props}
    />
  )
);

Select.displayName = 'Select';
