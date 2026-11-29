// Uppskattad kostnad per åtgärd: ett intervall i kronor som AI:n föreslår och
// som går att ändra. Ger en ungefärlig kostnad innan man bestämmer sig.
import type { Kostnadsintervall } from "./types";

const kr = (belopp: number) => belopp.toLocaleString("sv-SE");

/** "ca 500–1 500 kr", "1 200 kr" (ett exakt belopp, utan "ca") eller "ingen kostnad". */
export function formateraKostnad({ min, max }: Kostnadsintervall): string {
  if (max === 0) return "ingen kostnad";
  if (min === max) return `${kr(max)} kr`;
  return `ca ${kr(min)}–${kr(max)} kr`;
}

/** "X–Y kr" — summan av intervallen, för "Uppskattat totalt". */
export function formateraTotal({ min, max }: Kostnadsintervall): string {
  return min === max ? `${kr(max)} kr` : `${kr(min)}–${kr(max)} kr`;
}

export function summeraKostnader(intervall: (Kostnadsintervall | undefined)[]): Kostnadsintervall | null {
  const kanda = intervall.filter((k): k is Kostnadsintervall => Boolean(k));
  if (kanda.length === 0) return null;
  return kanda.reduce((summa, k) => ({ min: summa.min + k.min, max: summa.max + k.max }), { min: 0, max: 0 });
}

/**
 * Förifyllt värde för verklig kostnad i Tidslinjen: mitten av intervallet,
 * avrundat till hundratal (till tiotal under 100 kr). Användaren skriver över
 * det med vad det faktiskt kostade.
 */
export function forslagPaVerkligKostnad({ min, max }: Kostnadsintervall): number {
  const mitt = (min + max) / 2;
  const steg = mitt < 100 ? 10 : 100;
  return Math.round(mitt / steg) * steg;
}

/** Gör ett intervall av två valfria tal: rimliga, hela kronor och min ≤ max. */
export function rensaIntervall(min: number, max: number): Kostnadsintervall | null {
  if (!Number.isFinite(min) || !Number.isFinite(max)) return null;
  const a = Math.max(0, Math.round(min));
  const b = Math.max(0, Math.round(max));
  return { min: Math.min(a, b), max: Math.max(a, b) };
}
