// Steg 9.5 — klientsidans anrop till app/api/parse-dump. Ersätter den
// tidsstyrda stubben (lib/dumpStub.ts, borttagen); samma exporterade form
// (DumpForslag, sorteraDumptext) så väntan/sorterings-skärmen ändrades minimalt.
import type { Insats, Prioritet, Rum } from "./types";

export type DumpForslag = {
  rubrik: string;
  motivering: string;
  rumId: string;
  prioritet: Prioritet;
  insats: Insats;
  tidsuppskattning: string;
  traffatRum: boolean;
};

export class DumpSorteringError extends Error {}

export async function sorteraDumptext(text: string, rum: Rum[]): Promise<DumpForslag[]> {
  const response = await fetch("/api/parse-dump", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text,
      rum: rum.map((r) => ({ id: r.id, namn: r.namn })),
    }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok || !data?.ok) {
    throw new DumpSorteringError(data?.error ?? "Kunde inte sortera texten just nu.");
  }

  return data.forslag as DumpForslag[];
}
