"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * Sant så fort användaren har navigerat inom appen sedan sidan laddades.
 * Modulvariabeln överlever klientnavigering men nollställs vid omladdning
 * eller direktinträde — då finns inget i appen att gå tillbaka till.
 */
let harAppHistorik = false;
let senasteSokvag: string | null = null;

/**
 * Monteras en gång i huvudlayouten och noterar klientnavigeringar. Jämför
 * mot föregående sökväg i stället för en "första rendering"-ref, eftersom
 * StrictMode kör effekten två gånger vid montering i dev.
 */
export function AppHistorik() {
  const pathname = usePathname();

  useEffect(() => {
    if (senasteSokvag !== null && senasteSokvag !== pathname) harAppHistorik = true;
    senasteSokvag = pathname;
  }, [pathname]);

  return null;
}

/**
 * QA-16: "Tillbaka" går bakåt i historiken bara om föregående sida ligger i
 * appen; vid direktinträde (t.ex. en delad länk) går den till föräldrasidan
 * i stället för ut ur appen.
 */
export function useTillbaka(foraldersida: string) {
  const router = useRouter();
  return () => {
    if (harAppHistorik) router.back();
    else router.replace(foraldersida);
  };
}
