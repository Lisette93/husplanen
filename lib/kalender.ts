// Datum för Kalender: sysslornas tillfällen och agendans fyra veckor. Datum är
// lokala "YYYY-MM-DD"-strängar, samma form som Atgard.narDatum.
import type { Syssla, Upprepning } from "./types";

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

export const UPPREPNING_TEXT: Record<Upprepning, string> = {
  "varje-vecka": "varje vecka",
  "varannan-vecka": "varannan vecka",
  "varje-manad": "varje månad",
  "var-tredje-manad": "var tredje månad",
  "varje-halvar": "varje halvår",
  "varje-ar": "varje år",
};

/** Hur många månader mellan tillfällena; null för veckointervallen. */
const MANADSSTEG: Partial<Record<Upprepning, number>> = {
  "varje-manad": 1,
  "var-tredje-manad": 3,
  "varje-halvar": 6,
  "varje-ar": 12,
};

/**
 * Sysslans tillfällen mellan fran och till (båda inklusive), aldrig före
 * startdatumet. Veckointervallen räknas från första tillfället efter start.
 * Månadsintervallen räknas från startdatumets månad, i steg om 1, 3, 6 eller
 * 12 månader. Finns inte dagen i månaden (31 i november, 29 februari ett år
 * som inte är skottår) blir det sista dagen.
 */
export function tillfallen(syssla: Syssla, fran: string, till: string): string[] {
  const resultat: string[] = [];
  const manadssteg = MANADSSTEG[syssla.upprepning];
  if (manadssteg) {
    const start = franDatumStr(syssla.startDatum);
    const dag = syssla.dagIManaden ?? start.getDate();
    for (let manad = start.getMonth(); ; manad += manadssteg) {
      const sista = new Date(start.getFullYear(), manad + 1, 0).getDate();
      const datum = datumStr(new Date(start.getFullYear(), manad, Math.min(dag, sista)));
      if (datum > till) break;
      if (datum >= fran && datum >= syssla.startDatum) resultat.push(datum);
    }
    return resultat;
  }
  const steg = syssla.upprepning === "varannan-vecka" ? 14 : 7;
  const forskjutning = ((syssla.veckodag ?? veckodagFor(syssla.startDatum)) - veckodagFor(syssla.startDatum) + 7) % 7;
  let datum = plusDagar(syssla.startDatum, forskjutning);
  while (datum < fran) datum = plusDagar(datum, steg);
  for (; datum <= till; datum = plusDagar(datum, steg)) resultat.push(datum);
  return resultat;
}

/** Nästa tillfälle från och med fran som inte är avbockat (inom drygt ett år), eller null. */
export function nastaTillfalle(syssla: Syssla, fran: string): string | null {
  return tillfallen(syssla, fran, plusDagar(fran, 400)).find((d) => !syssla.avbockade.includes(d)) ?? null;
}
