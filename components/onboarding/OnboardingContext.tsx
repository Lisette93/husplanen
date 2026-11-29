"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { STANDARDHUS, type HusProfil } from "@/lib/hemStore";
import type { RumForslag } from "@/lib/onboardingRum";
import type { Bostadstyp, Klimatzon } from "@/lib/types";

export type OnboardingRum = RumForslag & { tempId: string };
export type Delning = "ensam" | "flera";

type OnboardingContextValue = {
  bostadstyp: Bostadstyp;
  /** Byggåret; null = "Vet inte". */
  byggar: number | null;
  klimatzon: Klimatzon;
  rum: OnboardingRum[];
  delning: Delning | null;
  /** Steg 3: testpersonens namn och, vid "Vi är flera", de andras. */
  namn: string;
  andraNamn: string[];
  dumptext: string;
  /** Svaren från steg 1 som husprofil — det som sparas när onboardingen är klar. */
  husProfil: HusProfil;
  setBostadstyp: (v: Bostadstyp) => void;
  setByggar: (v: number | null) => void;
  setKlimatzon: (v: Klimatzon) => void;
  setRum: (rum: OnboardingRum[]) => void;
  setDelning: (v: Delning) => void;
  setNamn: (v: string) => void;
  setAndraNamn: (v: string[]) => void;
  setDumptext: (v: string) => void;
};

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

/**
 * Ett steg per skärm (17 · 18 · 19 · 3), en gemensam provider på
 * onboarding-layouten så svaren finns kvar när man backar mellan dem.
 * Förvalen är en vanlig villa (STANDARDHUS) med okänt byggår — testpersonen rättar dem.
 */
export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [bostadstyp, setBostadstyp] = useState<Bostadstyp>(STANDARDHUS.bostadstyp);
  const [byggar, setByggar] = useState<number | null>(null);
  const [klimatzon, setKlimatzon] = useState<Klimatzon>(STANDARDHUS.klimatzon);
  const [rum, setRum] = useState<OnboardingRum[]>([]);
  const [delning, setDelning] = useState<Delning | null>(null);
  const [namn, setNamn] = useState("");
  const [andraNamn, setAndraNamn] = useState<string[]>([""]);
  const [dumptext, setDumptext] = useState("");

  const value = useMemo<OnboardingContextValue>(() => {
    const husProfil: HusProfil = { bostadstyp, klimatzon, ...(byggar ? { byggar } : {}) };
    return {
      bostadstyp,
      byggar,
      klimatzon,
      rum,
      delning,
      namn,
      andraNamn,
      dumptext,
      husProfil,
      setBostadstyp,
      setByggar,
      setKlimatzon,
      setRum,
      setDelning,
      setNamn,
      setAndraNamn,
      setDumptext,
    };
  }, [bostadstyp, byggar, klimatzon, rum, delning, namn, andraNamn, dumptext]);

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) throw new Error("useOnboarding måste användas inuti OnboardingProvider");
  return context;
}
