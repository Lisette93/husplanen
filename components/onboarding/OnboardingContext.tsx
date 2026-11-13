"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { STANDARDHUS, type HusProfil } from "@/lib/hemStore";
import type { RumForslag } from "@/lib/onboardingRum";
import type { Bostadstyp, Byggarsspann, Klimatzon } from "@/lib/types";

export type OnboardingRum = RumForslag & { tempId: string };
export type Delning = "ensam" | "flera";

type OnboardingContextValue = {
  bostadstyp: Bostadstyp;
  byggarsspann: Byggarsspann;
  exaktAr: string;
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
  setByggarsspann: (v: Byggarsspann) => void;
  setExaktAr: (v: string) => void;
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
 * Förvalen är en vanlig villa (STANDARDHUS) — testpersonen rättar dem.
 */
export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [bostadstyp, setBostadstyp] = useState<Bostadstyp>(STANDARDHUS.bostadstyp);
  const [byggarsspann, setByggarsspann] = useState<Byggarsspann>(STANDARDHUS.byggarsspann);
  const [exaktAr, setExaktAr] = useState("");
  const [klimatzon, setKlimatzon] = useState<Klimatzon>(STANDARDHUS.klimatzon);
  const [rum, setRum] = useState<OnboardingRum[]>([]);
  const [delning, setDelning] = useState<Delning | null>(null);
  const [namn, setNamn] = useState("");
  const [andraNamn, setAndraNamn] = useState<string[]>([""]);
  const [dumptext, setDumptext] = useState("");

  const value = useMemo<OnboardingContextValue>(() => {
    const ar = Number.parseInt(exaktAr, 10);
    const husProfil: HusProfil = {
      bostadstyp,
      byggarsspann,
      klimatzon,
      ...(ar >= 1600 && ar <= new Date().getFullYear() ? { byggar: ar } : {}),
    };
    return {
      bostadstyp,
      byggarsspann,
      exaktAr,
      klimatzon,
      rum,
      delning,
      namn,
      andraNamn,
      dumptext,
      husProfil,
      setBostadstyp,
      setByggarsspann,
      setExaktAr,
      setKlimatzon,
      setRum,
      setDelning,
      setNamn,
      setAndraNamn,
      setDumptext,
    };
  }, [bostadstyp, byggarsspann, exaktAr, klimatzon, rum, delning, namn, andraNamn, dumptext]);

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) throw new Error("useOnboarding måste användas inuti OnboardingProvider");
  return context;
}
