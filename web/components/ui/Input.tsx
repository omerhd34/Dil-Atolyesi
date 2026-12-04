import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  optionalLabel?: string;
  labelHint?: string;
  error?: string;
  endIcon?: ReactNode;
};

export function Input({
  id,
  label,
  optionalLabel,
  labelHint,
  error,
  endIcon,
  className = "",
  disabled,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) {
  const inputId = id ?? props.name;
  const labelHintId =
    labelHint && inputId ? `${inputId}-label-hint` : undefined;
  const describedBy = [
    ariaDescribedBy,
    labelHintId,
    error && inputId ? `${inputId}-error` : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex w-full flex-col gap-1.5 text-sm">
      <div className="inline-flex min-h-5 flex-wrap items-baseline gap-x-1.5">
        <label
          htmlFor={inputId}
          className="font-medium text-brand-900 dark:text-brand-100"
        >
          {label}
        </label>
        {optionalLabel ? (
          <span className="text-xs font-normal text-brand-600 dark:text-brand-400">
            ({optionalLabel})
          </span>
        ) : null}
        {labelHint ? (
          <p
            id={labelHintId}
            className="m-0 text-xs font-normal text-brand-600 dark:text-brand-400"
          >
            ({labelHint})
          </p>
        ) : null}
      </div>
      <div
        className={cn("glass-input", endIcon && "pr-1")}
        data-invalid={Boolean(error) || undefined}
        data-disabled={disabled || undefined}
      >
        <input
          id={inputId}
          disabled={disabled}
          className={cn(
            "glass-input-control w-full px-3",
            endIcon && "pr-11",
            className,
          )}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy || undefined}
          {...props}
        />
        {endIcon ? (
          <div className="absolute inset-y-0 right-0 flex items-center pr-2.5">
            {endIcon}
          </div>
        ) : null}
      </div>
      {error ? (
        <span
          id={inputId ? `${inputId}-error` : undefined}
          className="text-xs text-red-600 dark:text-red-400"
        >
          {error}
        </span>
      ) : null}
    </div>
  );
}
