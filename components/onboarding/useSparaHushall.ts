"use client";

import { useOnboarding } from "@/components/onboarding/OnboardingContext";
import { nyPerson } from "@/lib/hemStore";
import { markeraOnboardingKlar } from "@/lib/onboarding";
import { useRumData } from "@/lib/RumDataContext";

/**
 * Onboardingens avslut — "Jag börjar tomt" och en lyckad sortering. Sparar
 * hushållet från svaren (husprofil, testpersonens namn och de andras vid "Vi är
 * flera"), skapar rummen från steg 2 och markerar onboardingen som klar.
 * Returnerar vilket riktigt rum varje rum från steg 2 blev (QA-14: sorteringen
 * får rummen med sina tillfälliga id:n) och vem som är testpersonen.
 */
export function useSparaHushall() {
  const { husProfil, namn, andraNamn, delning, rum: wizardRum } = useOnboarding();
  const { startaHushall, skapaRum } = useRumData();

  return () => {
    const namnen = [namn, ...(delning === "flera" ? andraNamn : [])].map((n) => n.trim()).filter(Boolean);
    const personer = (namnen.length > 0 ? namnen : ["Du"]).map(nyPerson);
    startaHushall(husProfil, personer);

    const idForNamn = new Map<string, string>();
    const idForTempId = new Map<string, string>();
    for (const w of wizardRum) {
      const nyckel = w.namn.toLowerCase();
      if (!idForNamn.has(nyckel)) {
        idForNamn.set(nyckel, skapaRum({ namn: w.namn, typ: w.typ, vaning: w.vaning }));
      }
      idForTempId.set(w.tempId, idForNamn.get(nyckel)!);
    }

    markeraOnboardingKlar();
    return { idForTempId, personId: personer[0].id };
  };
}
