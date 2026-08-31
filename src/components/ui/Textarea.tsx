import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  helperText,
  className,
  id,
  rows = 3,
  ...props
}) => {
  const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label htmlFor={textareaId} className="text-xs font-semibold text-slate-300 tracking-wide">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        rows={rows}
        className={twMerge(
          clsx(
            'w-full bg-slate-900/90 border rounded-lg px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 transition-all resize-y',
            error
              ? 'border-rose-500/80 focus:ring-rose-500/30'
              : 'border-slate-700/80 focus:border-indigo-500 focus:ring-indigo-500/20',
            className
          )
        )}
        {...props}
      />
      {error && <span className="text-[11px] text-rose-400">{error}</span>}
      {helperText && !error && <span className="text-[11px] text-slate-400">{helperText}</span>}
    </div>
  );
};
