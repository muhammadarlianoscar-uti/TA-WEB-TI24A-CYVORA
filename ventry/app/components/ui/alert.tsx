import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const alertVariants = cva(
  'relative flex w-full items-start gap-3 rounded-2xl border p-4 text-xs',
  {
    variants: {
      variant: {
        default: 'border-slate-800 bg-slate-900 text-slate-200',
        success: 'border-emerald-500/40 bg-emerald-950/40 text-emerald-200',
        warning: 'border-amber-500/40 bg-amber-950/40 text-amber-200',
        destructive: 'border-red-500/40 bg-red-950/40 text-red-200',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

export const Alert: React.FC<AlertProps> = ({ className, variant, ...props }) => (
  <div role="alert" className={cn(alertVariants({ variant }), className)} {...props} />
);
