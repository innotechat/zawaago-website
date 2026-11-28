import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  isHoverable?: boolean;
  isGlass?: boolean;
  delay?: number;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, className, isHoverable = true, isGlass = false, ...props }, ref) => {
    const baseClasses =
      'rounded-xl border border-[var(--border)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]';
    const variantClasses = isGlass
      ? 'bg-[var(--card)]/80 backdrop-blur-md'
      : 'bg-[var(--card)] text-[var(--card-foreground)]';
    const hoverClasses = isHoverable
      ? 'hover:border-[var(--foreground)]/20 hover:shadow-md'
      : '';

    return (
      <div
        ref={ref}
        className={cn(baseClasses, variantClasses, hoverClasses, className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export { Card };