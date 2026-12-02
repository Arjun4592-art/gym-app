"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

type FieldA11y = { id: string; "aria-describedby"?: string; "aria-invalid"?: boolean };

type FormFieldProps = {
  label: string;
  hint?: string;
  error?: string;
  optionalLabel?: string;
  className?: string;
  children: (props: FieldA11y) => React.ReactNode;
};

/** Label, input slot, hint and error. The input receives the ids it needs to be announced correctly. */
export function FormField({ label, hint, error, optionalLabel, className, children }: FormFieldProps) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-2 text-sm font-semibold">
        <span>{label}</span>
        {optionalLabel && <span className="text-xs font-medium text-muted">{optionalLabel}</span>}
      </label>
      {children({ id, "aria-describedby": describedBy, "aria-invalid": error ? true : undefined })}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
