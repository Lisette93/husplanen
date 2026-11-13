"use client";

import { useEffect } from "react";
import { skrivHemData } from "@/lib/hemStore";
import { markeraOnboardingKlar } from "@/lib/onboarding";
import { skapaTesthus } from "@/lib/testhus";

/**
 * Nollställer appen (som /aterstall), skriver testhushållet och markerar
 * onboardingen som klar. Laddar sedan om till Hem, så att inget gammalt
 * ligger kvar i minnet.
 */
export function Testhus() {
  useEffect(() => {
    const parametrar = new URLSearchParams(window.location.search);
    const namn = parametrar.get("namn")?.trim() || "Sara";
    const med = parametrar.get("med")?.trim() || "Karl";
    try {
      window.localStorage.clear();
      skrivHemData(skapaTesthus(namn, med));
      markeraOnboardingKlar();
    } catch {
      // Utan lagring går det inte att ladda ett hushåll; Hem visar då en tom app.
    }
    window.location.replace("/");
  }, []);

  return <main className="flex flex-1 flex-col" />;
}
