"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * BYGGREGLER §5, "kvar att lösa i kod": fokus flyttas till rubriken vid
 * skärmbyte. Körs inte vid första sidladdningen — webbläsaren hanterar den
 * själv — bara vid efterföljande klientnavigering (usePathname ändras).
 * Matchar både h1 (egna routes, t.ex. Uppgiftsdetalj) och h2 (flikarna
 * inuti Plan, där rubriken redan låg en nivå ner innan det här steget).
 */
export function FokusVidSkarmbyte() {
  const pathname = usePathname();
  const forstaRendering = useRef(true);

  useEffect(() => {
    if (forstaRendering.current) {
      forstaRendering.current = false;
      return;
    }
    const rubrik = document.querySelector<HTMLElement>("main h1, main h2");
    if (!rubrik) return;
    if (!rubrik.hasAttribute("tabindex")) {
      rubrik.setAttribute("tabindex", "-1");
    }
    rubrik.focus();
  }, [pathname]);

  return null;
}
