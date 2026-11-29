// Klientsidans anrop till app/api/bedom-igen — "Bedöm igen" i uppgiftsdetaljen.
import type { Atgard, Insats, Kostnadsintervall, Prioritet } from "./types";

export type Bedomning = {
  prioritet: Prioritet;
  insats: Insats;
  tidsuppskattning: string;
  motivering: string;
  uppskattadKostnad?: Kostnadsintervall;
};

export class BedomningError extends Error {}

/** Samma marginal som sorteringen (lib/parseDump.ts): över serverns 40 s. */
const TIDSGRANS_MS = 45_000;

export async function bedomIgen(atgard: Atgard, rumNamn: string | undefined, svar: string): Promise<Bedomning> {
  let response: Response;
  try {
    response = await fetch("/api/bedom-igen", {
      method: "POST",
      signal: AbortSignal.timeout(TIDSGRANS_MS),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        rubrik: atgard.rubrik,
        rum: rumNamn,
        prioritet: atgard.prioritet,
        insats: atgard.insats,
        tidsuppskattning: atgard.tidsuppskattning,
        motivering: atgard.motivering,
        kostnadMin: atgard.uppskattadKostnad?.min,
        kostnadMax: atgard.uppskattadKostnad?.max,
        foljdfraga: atgard.foljdfraga,
        svar,
      }),
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "TimeoutError") {
      throw new BedomningError("Det tog för lång tid. Kontrollera uppkopplingen och försök igen.");
    }
    throw new BedomningError("Kunde inte nå Husplanen. Kontrollera uppkopplingen och försök igen.");
  }
  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.ok) {
    throw new BedomningError(data?.error ?? "Kunde inte bedöma åtgärden just nu.");
  }
  return data.bedomning as Bedomning;
}
