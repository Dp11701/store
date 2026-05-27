'use client';

import React from 'react';
import { cn } from '@/lib/utils';

/**
 * Input — Thiên Nga Store
 *
 * Spec (IMPLEMENTATION_GUIDE.md §2.2):
 *   font:           Inter 400 14px
 *   padding:        13px 14px
 *   border:         1px solid --tn-border-strong
 *   border-radius:  2px
 *   focus:          border-color --tn-fg-1  ← NO glow, NO ring
 *   placeholder:    color --tn-fg-3
 */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, type = 'text', id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-[13px] font-medium text-[var(--tn-fg-1)] mb-2"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          type={type}
          ref={ref}
          className={cn(
            // Base
            'w-full font-body text-[14px] text-[var(--tn-fg-1)]',
            'px-[14px] py-[13px]',
            'bg-[var(--tn-bg-surface)]',
            'border border-[var(--tn-border-strong)] rounded-button',
            'placeholder:text-[var(--tn-fg-3)]',
            // Focus — border only, no ring/glow
            'outline-none focus:border-[var(--tn-fg-1)]',
            'transition-colors duration-fast',
            // States
            error && 'border-[var(--tn-danger)] focus:border-[var(--tn-danger)]',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-[12px] text-[var(--tn-danger)] mt-1" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="text-[12px] text-[var(--tn-fg-3)] mt-1">{helperText}</p>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';

export default Input;
