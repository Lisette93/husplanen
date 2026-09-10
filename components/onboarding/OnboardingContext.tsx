"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { getHus } from "@/lib/data";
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
  dumptext: string;
  setBostadstyp: (v: Bostadstyp) => void;
  setByggarsspann: (v: Byggarsspann) => void;
  setExaktAr: (v: string) => void;
  setKlimatzon: (v: Klimatzon) => void;
  setRum: (rum: OnboardingRum[]) => void;
  setDelning: (v: Delning) => void;
  setDumptext: (v: string) => void;
};

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

/**
 * Ett steg per skärm (17 · 18 · 19 · 3), en gemensam provider på
 * onboarding-layouten så svaren finns kvar när man backar mellan dem.
 * Förvalen speglar husets redan gissade profil (BYGGREGLER §6) — samma
 * antagande som "Vi gissar zon 3 utifrån Uppsala" i skärm 17.
 */
export function OnboardingProvider({ children }: { children: ReactNode }) {
  const hus = getHus();
  const [bostadstyp, setBostadstyp] = useState<Bostadstyp>(hus.bostadstyp);
  const [byggarsspann, setByggarsspann] = useState<Byggarsspann>(hus.byggarsspann);
  const [exaktAr, setExaktAr] = useState("");
  const [klimatzon, setKlimatzon] = useState<Klimatzon>(hus.klimatzon);
  const [rum, setRum] = useState<OnboardingRum[]>([]);
  const [delning, setDelning] = useState<Delning | null>(null);
  const [dumptext, setDumptext] = useState("");

  const value = useMemo<OnboardingContextValue>(
    () => ({
      bostadstyp,
      byggarsspann,
      exaktAr,
      klimatzon,
      rum,
      delning,
      dumptext,
      setBostadstyp,
      setByggarsspann,
      setExaktAr,
      setKlimatzon,
      setRum,
      setDelning,
      setDumptext,
    }),
    [bostadstyp, byggarsspann, exaktAr, klimatzon, rum, delning, dumptext],
  );

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) throw new Error("useOnboarding måste användas inuti OnboardingProvider");
  return context;
}
