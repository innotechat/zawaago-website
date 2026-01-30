import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'gradient';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  is3D?: boolean;
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', is3D = true, children, ...props }, ref) => {
    const baseClasses = "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
    
    const variants = {
      default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
      outline: "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground",
      ghost: "hover:bg-accent hover:text-accent-foreground",
      gradient: "bg-gradient-to-r from-zawaago-blue to-zawaago-purple text-white hover:from-zawaago-blue/90 hover:to-zawaago-purple/90 shadow-lg hover:shadow-xl"
    };
    
    const sizes = {
      sm: "h-9 px-4 text-sm",
      md: "h-12 px-6 text-base",
      lg: "h-14 px-8 text-lg",
      xl: "h-16 px-10 text-xl"
    };
    
    const motionProps = is3D ? {
      whileHover: { y: -2, scale: 1.02 },
      whileTap: { y: 0, scale: 0.98 },
      transition: { type: "spring", stiffness: 400, damping: 17 }
    } : {};
    
    return (
      <motion.button
        className={cn(
          baseClasses,
          variants[variant],
          sizes[size],
          is3D && "button-3d transform-gpu",
          className
        )}
        ref={ref}
        {...motionProps}
        {...(props as any)}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export { Button };