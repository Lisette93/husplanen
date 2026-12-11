"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/cn";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  /** Dialogens rubrik. Utelämnas bara tillsammans med labelledBy, när rubriken ligger i innehållet. */
  title?: string;
  /** id på en rubrik i innehållet som namnger dialogen; Dialog ritar då ingen egen rubrik. */
  labelledBy?: string;
  /** "kort": ljust kort mot nederkanten (standard). "gron": grön helskärm inom 390px-ramen (skärm 23). */
  variant?: "kort" | "gron";
  children?: ReactNode;
  className?: string;
  /** Elementet som ska ha fokus när dialogen öppnas (BYGGREGLER §5: fokus på den ofarliga knappen). */
  initialFocusRef?: RefObject<HTMLElement | null>;
};

const FOKUSERBART = 'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

/** Overlay + kort ankrat mot nederkant (skärm 22, 23), med fokusfångst. */
export function Dialog({
  open,
  onClose,
  title,
  labelledBy,
  variant = "kort",
  children,
  className,
  initialFocusRef,
}: DialogProps) {
  const kortRef = useRef<HTMLDivElement>(null);
  const senastFokuserade = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) return;

    senastFokuserade.current = document.activeElement;
    const startFokus = initialFocusRef?.current ?? kortRef.current?.querySelector<HTMLElement>(FOKUSERBART);
    startFokus?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !kortRef.current) return;

      const fokuserbara = Array.from(kortRef.current.querySelectorAll<HTMLElement>(FOKUSERBART));
      if (fokuserbara.length === 0) return;
      const forsta = fokuserbara[0];
      const sista = fokuserbara[fokuserbara.length - 1];

      if (event.shiftKey && document.activeElement === forsta) {
        event.preventDefault();
        sista.focus();
      } else if (!event.shiftKey && document.activeElement === sista) {
        event.preventDefault();
        forsta.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (senastFokuserade.current instanceof HTMLElement) senastFokuserade.current.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[rgba(28,24,16,.55)]">
      {/* Overlayn stänger vid klick men är inte en egen stoppunkt i tangentbordsordningen —
          Escape (ovan) är keyboard-vägen, och en riktig <button> (inte en div med onClick,
          BYGGREGLER §5) håller ändå samma beteende för musen. */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default"
      />
      <div
        ref={kortRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy ?? "dialog-titel"}
        className={cn(
          variant === "kort" && [
            // Fast mot skärmen, inom 390px-ramen, och scrollbar om innehållet inte ryms (ner till 320×568).
            "absolute bottom-5 left-1/2 w-[min(358px,calc(100vw-2rem))] -translate-x-1/2",
            "max-h-[calc(100dvh-2.5rem)] overflow-y-auto overscroll-contain",
            "rounded-papper bg-bakgrund p-5 shadow-[0_20px_50px_rgba(0,0,0,.4)]",
          ].join(" "),
          variant === "gron" &&
            "absolute inset-y-0 left-1/2 w-full max-w-[390px] -translate-x-1/2 overflow-y-auto overscroll-contain bg-gron px-5 py-8",
          className,
        )}
        onClick={(event) => event.stopPropagation()}
      >
        {!labelledBy && (
          <h2 id="dialog-titel" className="mb-2 font-fraunces text-[21px] text-mork">
            {title}
          </h2>
        )}
        {children}
      </div>
    </div>
  );
}
