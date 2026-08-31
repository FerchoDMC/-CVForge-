import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'emerald' | 'indigo' | 'amber' | 'rose' | 'slate';
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'slate',
  icon,
}) => {
  const variantStyles = {
    emerald: 'bg-emerald-950/70 border-emerald-800/60 text-emerald-300',
    indigo: 'bg-indigo-950/70 border-indigo-800/60 text-indigo-300',
    amber: 'bg-amber-950/70 border-amber-800/60 text-amber-300',
    rose: 'bg-rose-950/70 border-rose-800/60 text-rose-300',
    slate: 'bg-slate-800/80 border-slate-700/60 text-slate-300',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium ${variantStyles[variant]}`}>
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
};
