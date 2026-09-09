"use client";

import { useEffect, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children?: ReactNode;
  className?: string;
};

/**
 * Overlay + kort ankrat mot nederkant (skärm 22, 23).
 * Fokusfångst och fokus på den ofarliga knappen är Steg 10 — se BUILD_PLAN.md.
 */
export function Dialog({ open, onClose, title, children, className }: DialogProps) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[rgba(28,24,16,.55)]" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-titel"
        className={cn(
          "absolute inset-x-4 bottom-5 rounded-papper bg-bakgrund p-5 shadow-[0_20px_50px_rgba(0,0,0,.4)]",
          className,
        )}
        onClick={(event) => event.stopPropagation()}
      >
        <h3 id="dialog-titel" className="mb-2 font-fraunces text-[21px] text-mork">
          {title}
        </h3>
        {children}
      </div>
    </div>
  );
}
