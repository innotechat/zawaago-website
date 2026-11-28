import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'gradient';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  is3D?: boolean;
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', is3D = false, children, type = 'button', ...props }, ref) => {
    const baseClasses =
      'inline-flex items-center justify-center rounded-lg font-medium whitespace-nowrap shrink-0 transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50 cursor-pointer';

    const variants = {
      default:
        'bg-[var(--foreground)] text-[var(--background)] hover:opacity-90 active:scale-[0.98]',
      secondary:
        'bg-[var(--secondary)] text-[var(--foreground)] border border-[var(--border)] hover:bg-[var(--accent)]',
      outline:
        'border border-[var(--border)] bg-transparent text-[var(--foreground)] hover:bg-[var(--secondary)] hover:border-[var(--foreground)]/30',
      ghost:
        'bg-transparent text-[var(--foreground)] hover:bg-[var(--secondary)]',
      gradient:
        'bg-[var(--primary)] text-white hover:bg-[#1e40af] dark:hover:bg-[#2563eb] shadow-sm active:scale-[0.98]',
    };

    const sizes = {
      sm: 'h-9 px-4 text-xs tracking-wide',
      md: 'h-10 px-5 text-sm',
      lg: 'h-12 px-6 text-sm font-semibold',
      xl: 'h-12 px-7 text-sm font-semibold',
    };

    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          baseClasses,
          variants[variant],
          sizes[size],
          is3D && 'hover:-translate-y-0.5',
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };