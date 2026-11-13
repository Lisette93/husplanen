"use client";

import { useId, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
  /** Valfri andra rad under etiketten, t.ex. vem och hur ofta (Kalenders sysslor). */
  description?: string;
};

/**
 * Verklig <input type="checkbox">. Måste stå i ett <fieldset> med <legend>
 * när den används i grupp (BYGGREGLER §5) — det sköter skärmen som använder den.
 */
export function Checkbox({ label, description, id, className, ...props }: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <label
      htmlFor={inputId}
      className="flex min-h-[44px] cursor-pointer items-center gap-3"
    >
      <span className="relative inline-flex h-[22px] w-[22px] shrink-0">
        <input
          type="checkbox"
          id={inputId}
          className={cn(
            "peer h-[22px] w-[22px] shrink-0 appearance-none rounded-kontroll border-[1.5px] border-kontroll bg-transparent",
            "checked:border-gron checked:bg-gron",
            "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2",
            className,
          )}
          {...props}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs text-bakgrund opacity-0 peer-checked:opacity-100"
        >
          ✓
        </span>
      </span>
      {description ? (
        <span className="flex-1">
          <span className="block text-sm font-medium text-mork">{label}</span>
          <span className="block text-xs text-text-svag">{description}</span>
        </span>
      ) : (
        <span className="text-sm text-text">{label}</span>
      )}
    </label>
  );
}
