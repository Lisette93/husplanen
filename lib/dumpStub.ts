// Skärm 4 — stubbad sortering av fritextdumpen. BYGGREGLER §7: "AI-kategoriseringen ...
// Stubba med fasta svar." Ersätts av en riktig modell i steg 9.5 (app/api/parse-dump).
import type { Insats, Prioritet, Rum } from "./types";

const BRADSKANDE_ORD = ["läcker", "läcka", "droppar", "trasig", "trasigt", "spricker", "sprucken", "fukt"];

/** Nyckelord → rum-id i den fasta hushållsdatan (BYGGREGLER §6). Okänt rum faller tillbaka på rum[0]. */
const RUM_NYCKELORD: Record<string, string[]> = {
  kok: ["kök", "diskmaskin", "spis", "kyl", "frys", "fläkt"],
  badrum: ["badrum", "dusch", "toalett", "kran", "avlopp", "wc"],
  sovrum: ["sovrum"],
  vardagsrum: ["vardagsrum", "tv"],
  hall: ["hall", "ytterdörr", "tambur"],
  tvattstuga: ["tvättstuga", "tvättmaskin", "slang"],
  tak: ["tak", "skorsten", "vind"],
  fasad: ["fasad", "fönster", "staket", "måla", "dörr"],
  dranering: ["dränering", "källare", "fukt"],
  tradgard: ["trädgård", "gräsmatta", "häck", "stuprör", "hängränna", "altan"],
};

export type DumpForslag = {
  rubrik: string;
  motivering: string;
  rumId: string;
  prioritet: Prioritet;
  insats: Insats;
  tidsuppskattning: string;
  traffatRum: boolean;
};

/** En rad → ett förslag. Ren funktion så väntan/sorterings-skärmen kan räkna "M av N" innan den visar resultatet. */
export function sorteraDumptext(text: string, rum: Rum[]): DumpForslag[] {
  const rader = text
    .split("\n")
    .map((rad) => rad.trim())
    .filter(Boolean);

  return rader.map((rad) => {
    const nedre = rad.toLowerCase();
    const traffatTyp = Object.entries(RUM_NYCKELORD).find(([, ord]) => ord.some((o) => nedre.includes(o)))?.[0];
    const traffatRum = traffatTyp ? rum.find((r) => r.id === traffatTyp) : undefined;
    const bradskar = BRADSKANDE_ORD.some((o) => nedre.includes(o));

    return {
      rubrik: rad.charAt(0).toUpperCase() + rad.slice(1),
      motivering: `Skapad från din anteckning: "${rad}".`,
      rumId: traffatRum?.id ?? rum[0]?.id ?? "",
      prioritet: bradskar ? "Gör snart" : "Kan vänta",
      insats: "Liten insats",
      tidsuppskattning: "30 min",
      traffatRum: Boolean(traffatRum),
    };
  });
}
