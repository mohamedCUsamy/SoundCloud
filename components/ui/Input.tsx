"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...rest }, ref) => {
    const inputId = id ?? `input-${rest.name ?? Math.random().toString(36).slice(2)}`;
    return (
      <label htmlFor={inputId} className="block">
        {label && (
          <span className="block text-label-lg text-text-primary mb-1.5">
            {label}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full h-11 px-3 rounded bg-surface-container border text-body-md text-text-primary",
            "placeholder:text-text-secondary outline-none transition-colors",
            error
              ? "border-error focus:border-error"
              : "border-outline-variant focus:border-primary",
            className,
          )}
          {...rest}
        />
        {error && (
          <span className="block text-label-sm text-error mt-1">{error}</span>
        )}
      </label>
    );
  },
);
Input.displayName = "Input";
