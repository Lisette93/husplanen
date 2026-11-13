// Datum för Kalender: sysslornas tillfällen och agendans fyra veckor. Datum är
// lokala "YYYY-MM-DD"-strängar, samma form som Atgard.narDatum.
import type { Syssla } from "./types";

export function datumStr(datum: Date): string {
  const m = String(datum.getMonth() + 1).padStart(2, "0");
  const d = String(datum.getDate()).padStart(2, "0");
  return `${datum.getFullYear()}-${m}-${d}`;
}

export function franDatumStr(datum: string): Date {
  const [ar, manad, dag] = datum.split("-").map(Number);
  return new Date(ar, manad - 1, dag);
}

export function plusDagar(datum: string, dagar: number): string {
  const d = franDatumStr(datum);
  d.setDate(d.getDate() + dagar);
  return datumStr(d);
}

export function idag(): string {
  return datumStr(new Date());
}

/** 1 = måndag … 7 = söndag. */
export function veckodagFor(datum: string): number {
  return ((franDatumStr(datum).getDay() + 6) % 7) + 1;
}

export const VECKODAGAR = ["måndag", "tisdag", "onsdag", "torsdag", "fredag", "lördag", "söndag"];

/**
 * Sysslans tillfällen mellan fran och till (båda inklusive), aldrig före
 * startdatumet. Varannan vecka räknas från första tillfället efter start.
 * Varje månad: finns inte dagen i månaden (31 i november) blir det sista dagen.
 */
export function tillfallen(syssla: Syssla, fran: string, till: string): string[] {
  const resultat: string[] = [];
  if (syssla.upprepning === "varje-manad") {
    const start = franDatumStr(fran > syssla.startDatum ? fran : syssla.startDatum);
    for (let ar = start.getFullYear(), manad = start.getMonth(); ; manad++) {
      const sista = new Date(ar, manad + 1, 0).getDate();
      const datum = datumStr(new Date(ar, manad, Math.min(syssla.dagIManaden ?? 1, sista)));
      if (datum > till) break;
      if (datum >= fran && datum >= syssla.startDatum) resultat.push(datum);
    }
    return resultat;
  }
  const steg = syssla.upprepning === "varannan-vecka" ? 14 : 7;
  const forskjutning = ((syssla.veckodag ?? 1) - veckodagFor(syssla.startDatum) + 7) % 7;
  let datum = plusDagar(syssla.startDatum, forskjutning);
  while (datum < fran) datum = plusDagar(datum, steg);
  for (; datum <= till; datum = plusDagar(datum, steg)) resultat.push(datum);
  return resultat;
}
