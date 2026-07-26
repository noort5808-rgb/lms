import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

export interface CardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: React.ReactNode;
  hoverLift?: boolean;
  glowOnHover?: boolean;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  hoverLift = true,
  glowOnHover = true,
  className = '',
  ...props
}) => {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -4, transition: { duration: 0.2 } } : undefined}
      className={`bg-[#0D111E]/80 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 transition-colors duration-300 ${
        glowOnHover ? 'hover:border-purple-500/40 hover:shadow-[0_0_25px_rgba(139,92,246,0.12)]' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const CardHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`mb-4 ${className}`}>{children}</div>
);

export const CardTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <h3 className={`text-lg font-semibold text-slate-100 tracking-tight ${className}`}>{children}</h3>
);

export const CardDescription: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <p className={`text-xs text-slate-400 mt-1 leading-relaxed ${className}`}>{children}</p>
);

export const CardContent: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={className}>{children}</div>
);

export const CardFooter: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between ${className}`}>{children}</div>
);
