import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'purple' | 'cyan' | 'success' | 'warning' | 'danger' | 'neutral';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'purple',
  size = 'md',
  icon,
  className = ''
}) => {
  const sizeStyles = {
    sm: 'text-[10px] px-2 py-0.5 gap-1 font-medium',
    md: 'text-xs px-2.5 py-1 gap-1.5 font-semibold'
  };

  const variantStyles = {
    purple: 'bg-purple-950/60 text-purple-300 border border-purple-800/60 shadow-[0_0_12px_rgba(139,92,246,0.2)]',
    cyan: 'bg-cyan-950/60 text-cyan-300 border border-cyan-800/60 shadow-[0_0_12px_rgba(34,211,238,0.2)]',
    success: 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/60',
    warning: 'bg-amber-950/60 text-amber-300 border border-amber-800/60',
    danger: 'bg-rose-950/60 text-rose-300 border border-rose-800/60',
    neutral: 'bg-slate-900/80 text-slate-300 border border-slate-800'
  };

  return (
    <span
      className={`inline-flex items-center rounded-full tracking-wide uppercase whitespace-nowrap ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
};
