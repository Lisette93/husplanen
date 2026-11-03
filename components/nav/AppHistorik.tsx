"use client";

import { useRouter } from "next/navigation";

/**
 * Varje historiksteg som appen skapar numreras i history.state: push ger
 * föregående steg + 1, replace behåller numret, och bakåt/framåt läser
 * tillbaka numret som sparades på steget. Steg 0 är där användaren kom in
 * (direktinträde, delad länk) — det finns inget i appen före det. Numret
 * följer med webbläsarens historik, så det stämmer även efter omladdning.
 *
 * Next.js anropar window.history.pushState/replaceState vid varje
 * navigering och lägger sitt eget wrap ovanpå (app-router.js), så alla
 * navigeringar passerar här. Installeras när modulen laddas, före routerns
 * effekter.
 *
 * Varje steg minns också sökvägen till steget före (FORRA), så att man kan
 * se vad som ligger bakom ett steg utan att gå dit.
 */
const STEG = "__husplanenSteg";
const FORRA = "__husplanenForra";

function stegFor(state: unknown): number {
  const steg = (state as Record<string, unknown> | null)?.[STEG];
  return typeof steg === "number" ? steg : 0;
}

function forraFor(state: unknown): string | null {
  const forra = (state as Record<string, unknown> | null)?.[FORRA];
  return typeof forra === "string" ? forra : null;
}

if (typeof window !== "undefined") {
  const push = window.history.pushState.bind(window.history);
  const replace = window.history.replaceState.bind(window.history);
  window.history.pushState = (data, unused, url) =>
    push(
      {
        ...(data ?? {}),
        [STEG]: stegFor(window.history.state) + 1,
        [FORRA]: window.location.pathname,
      },
      unused,
      url,
    );
  window.history.replaceState = (data, unused, url) =>
    replace(
      {
        ...(data ?? {}),
        [STEG]: stegFor(window.history.state),
        [FORRA]: forraFor(window.history.state),
      },
      unused,
      url,
    );
}

/** Renderas i huvudlayouten så att numreringen ovan gäller från första sidan, inte först när en sida med Tillbaka laddas. */
export function AppHistorik() {
  return null;
}

/** Sant om föregående steg i historiken ligger i appen (se numreringen ovan). */
export function kanGaTillbaka(): boolean {
  return stegFor(window.history.state) > 0;
}

/** Sökvägen (utan query) till föregående steg i appen, eller null om det inte finns något. */
export function foregaendeSokvag(): string | null {
  return kanGaTillbaka() ? forraFor(window.history.state) : null;
}

/**
 * QA-16: "Tillbaka" går bakåt i historiken bara om föregående steg ligger i
 * appen; annars (direktinträde) till föräldrasidan i stället för ut ur appen.
 */
export function useTillbaka(foraldersida: string) {
  const router = useRouter();
  return () => {
    if (kanGaTillbaka()) router.back();
    else router.replace(foraldersida);
  };
}
