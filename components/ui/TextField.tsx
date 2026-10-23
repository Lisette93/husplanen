"use client";

import { useId, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
};

export function TextField({ label, hint, id, className, ...props }: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={inputId}
        className="text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag"
      >
        {label}
      </label>
      <input
        id={inputId}
        className={cn(
          "min-h-[52px] rounded-beslut border border-kontroll bg-papper px-[14px] text-[15px] text-mork",
          "placeholder:text-text-svag",
          "focus-visible:border-gron focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2",
          className,
        )}
        {...props}
      />
      {hint && <p className="text-xs text-text-svag">{hint}</p>}
    </div>
  );
}
