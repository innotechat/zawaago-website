import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  isHoverable?: boolean;
  isGlass?: boolean;
  delay?: number;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, className, isHoverable = true, isGlass = false, delay = 0 }, ref) => {
    const baseClasses = "rounded-2xl border backdrop-blur-sm transition-all duration-300";
    const variantClasses = isGlass 
      ? "bg-white/10 border-white/20 shadow-xl" 
      : "bg-card text-card-foreground shadow-lg";
    const hoverClasses = isHoverable 
      ? "card-hover hover:shadow-2xl hover:border-primary/20" 
      : "";
    
    return (
      <motion.div
        ref={ref}
        className={cn(baseClasses, variantClasses, hoverClasses, className)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        whileHover={isHoverable ? { y: -4 } : {}}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = "Card";

export { Card };