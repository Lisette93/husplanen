"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * BYGGREGLER §5, "kvar att lösa i kod": fokus flyttas till rubriken vid
 * skärmbyte. Körs inte vid första sidladdningen — webbläsaren hanterar den
 * själv — bara vid efterföljande klientnavigering (usePathname ändras).
 * Matchar både h1 (egna routes, t.ex. Uppgiftsdetalj) och h2 (flikarna
 * inuti Plan, där rubriken redan låg en nivå ner innan det här steget).
 *
 * Jämför mot föregående sökväg i stället för en "första rendering"-ref:
 * StrictMode kör effekten två gånger vid montering i dev, så ref-spärren
 * släppte igenom fokus redan vid första laddningen — och fokus som flyttas
 * innan användaren gjort något räknas av webbläsaren som tangentbordsfokus,
 * så fokusramen syntes på rubriken (t.ex. i onboardingen).
 */
let foregaendeSokvag: string | null = null;

export function FokusVidSkarmbyte() {
  const pathname = usePathname();

  useEffect(() => {
    const forstaLaddningen = foregaendeSokvag === null || foregaendeSokvag === pathname;
    foregaendeSokvag = pathname;
    if (forstaLaddningen) return;
    const rubrik = document.querySelector<HTMLElement>("main h1, main h2");
    if (!rubrik) return;
    if (!rubrik.hasAttribute("tabindex")) {
      rubrik.setAttribute("tabindex", "-1");
    }
    rubrik.focus();
  }, [pathname]);

  return null;
}
