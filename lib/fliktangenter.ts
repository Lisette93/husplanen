import type { KeyboardEvent } from "react";

/**
 * QA-29: piltangenter i en tablist (WAI-ARIA Tabs, automatisk aktivering).
 * Vänster/höger byter flik och flyttar fokus, Home/End går till första/sista.
 * Används ihop med tabIndex={aktiv ? 0 : -1} på flikarna, så att Tab bara
 * stannar på den aktiva fliken.
 */
export function fliktangenter<T extends string>(
  flikar: readonly T[],
  aktiv: T,
  valj: (flik: T) => void,
  idFor: (flik: T) => string,
) {
  return (event: KeyboardEvent<HTMLElement>) => {
    const index = flikar.indexOf(aktiv);
    const nasta: Record<string, number> = {
      ArrowRight: (index + 1) % flikar.length,
      ArrowLeft: (index - 1 + flikar.length) % flikar.length,
      Home: 0,
      End: flikar.length - 1,
    };
    if (!(event.key in nasta)) return;
    event.preventDefault();
    const flik = flikar[nasta[event.key]];
    valj(flik);
    document.getElementById(idFor(flik))?.focus();
  };
}
