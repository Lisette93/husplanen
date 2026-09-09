"use client";

import { useId, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type RadioRowProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
  description?: string;
};

/**
 * Verklig <input type="radio">. Måste stå i ett <fieldset> med <legend>
 * tillsammans med sina syskon (BYGGREGLER §5) — det sköter skärmen som använder den.
 */
export function RadioRow({ label, description, id, className, ...props }: RadioRowProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <label
      htmlFor={inputId}
      className="flex min-h-[52px] cursor-pointer items-start gap-3 py-1"
    >
      <span className="relative mt-0.5 inline-flex h-[22px] w-[22px] shrink-0">
        <input
          type="radio"
          id={inputId}
          className={cn(
            "peer h-[22px] w-[22px] shrink-0 appearance-none rounded-pill border-[1.5px] border-streckad bg-transparent",
            "checked:border-gron",
            "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2",
            className,
          )}
          {...props}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 m-auto h-[10px] w-[10px] scale-0 rounded-pill bg-gron peer-checked:scale-100"
        />
      </span>
      <span className="flex flex-col">
        <span className="text-sm font-medium text-text">{label}</span>
        {description && (
          <span className="text-xs text-text-svag">{description}</span>
        )}
      </span>
    </label>
  );
}
