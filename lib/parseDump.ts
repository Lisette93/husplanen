// Steg 9.5 — klientsidans anrop till app/api/parse-dump. Ersätter den
// tidsstyrda stubben (lib/dumpStub.ts, borttagen); samma exporterade form
// (DumpForslag, sorteraDumptext) så väntan/sorterings-skärmen ändrades minimalt.
import { PRIORITETSVIKT } from "./prioritet";
import type { Insats, Kostnadsintervall, Prioritet, Rum } from "./types";

/** Det modellen behöver veta om ett rum. Rum som inte skapats än (onboardingen) skickas med sitt tempId. */
export type RumForSortering = Pick<Rum, "id" | "namn">;

export type DumpForslag = {
  rubrik: string;
  motivering: string;
  rumId: string;
  prioritet: Prioritet;
  insats: Insats;
  tidsuppskattning: string;
  uppskattadKostnad?: Kostnadsintervall;
  foljdfraga?: string;
  traffatRum: boolean;
};

export class DumpSorteringError extends Error {}

/** Över serverns egen gräns (40 s, inget omförsök) men långt under SDK:ns standard på 10 min (QA-15). */
const TIDSGRANS_MS = 45_000;

export async function sorteraDumptext(text: string, rum: RumForSortering[]): Promise<DumpForslag[]> {
  let response: Response;
  try {
    response = await fetch("/api/parse-dump", {
      method: "POST",
      signal: AbortSignal.timeout(TIDSGRANS_MS),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        rum: rum.map((r) => ({ id: r.id, namn: r.namn })),
      }),
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "TimeoutError") {
      throw new DumpSorteringError("Det tog för lång tid att sortera. Kontrollera uppkopplingen och försök igen.");
    }
    throw new DumpSorteringError("Kunde inte nå Husplanen. Kontrollera uppkopplingen och försök igen.");
  }

  const data = await response.json().catch(() => null);

  if (!response.ok || !data?.ok) {
    throw new DumpSorteringError(data?.error ?? "Kunde inte sortera texten just nu.");
  }

  return data.forslag as DumpForslag[];
}

/** Sorteringsordning: det som brådskar först. */
export function efterPrioritet(a: DumpForslag, b: DumpForslag): number {
  return PRIORITETSVIKT[a.prioritet] - PRIORITETSVIKT[b.prioritet];
}

/** "1 sak" / "3 saker". */
export function antalSaker(antal: number): string {
  return `${antal} ${antal === 1 ? "sak" : "saker"}`;
}

/** Bekräftelsen när sorterade saker lagts till i ett befintligt hushåll. */
export function tillagdaText(antal: number): string {
  return `${antalSaker(antal)} ${antal === 1 ? "tillagd" : "tillagda"} i Plan. Ändra om något inte stämmer.`;
}

/**
 * Hur många saker texten verkar innehålla innan modellen svarat: en per rad,
 * eller — om allt står på en rad — en per komma/"och". Bara en uppskattning
 * för dumpens räknare och väntrubriken; det exakta antalet tar över när svaret
 * kommer.
 */
export function uppskattaAntal(text: string): number {
  const rader = text.split("\n").map((r) => r.trim()).filter(Boolean);
  if (rader.length !== 1) return rader.length;
  return rader[0].split(/,|;| och /).map((d) => d.trim()).filter(Boolean).length;
}
