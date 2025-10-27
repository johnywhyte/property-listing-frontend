import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-primary text-primary-foreground hover:bg-primary/80',
        secondary:
          'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
        destructive:
          'border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80',
        outline: 'text-foreground',
        fulfilled: 'bg-[#F5FFFB] border-[#53A35A] text-[#038740] font-normal',
        successful: 'bg-[#F5FFFB] border-[#53A35A] text-[#038740] font-normal',
        success: 'bg-[#F5FFFB] border-[#53A35A] text-[#038740] font-normal',
        received: 'bg-[#F5FFFB] border-[#53A35A] text-[#038740] font-normal',
        refunded: 'bg-[#F5FFFB] border-[#53A35A] text-[#038740] font-normal',
        completed: 'bg-[#F5FFFB] border-[#53A35A] text-[#038740] font-normal',
        pending: 'bg-[#FFFEF5] border-[#E28A06] text-[#E28A06] font-normal',
        'in-progress':
          'bg-[#FFFEF5] border-[#E28A06] text-[#E28A06] font-normal',
        failed: 'bg-[FFF5F5] border-[#E20606] text-[#E20606] font-normal',
        cancelled: 'bg-[FFF5F5] border-[#E20606] text-[#E20606] font-normal',
        active: 'bg-[#F5FFFB] border-[#53A35A] text-[#038740] font-normal',
        approved: 'bg-[#F5FFFB] border-[#53A35A] text-[#038740] font-normal',
        settled: 'bg-[#F5FFFB] border-[#53A35A] text-[#038740] font-normal',
        rejected: 'bg-[#FFF5F5] border-[#E20606] text-[#E20606] font-normal',
        not_processed:
          'bg-[#FFF5F5] border-[#E20606] text-[#E20606] font-normal',
        'in-review':
          'bg-[#93a1ec15] border-[#082aea] text-[#082aea] font-normal',
        saved: 'bg-[#FFFEF5] border-[#E28A06] text-[#E28A06] font-normal',
        inactive: 'bg-[#EEEEEE] border-[#898989] text-[#898989] font-normal',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
