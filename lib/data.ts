// Hus och personer kommer från hushållets sparade data (lib/hemStore.ts). Rum,
// åtgärder och tidslinjeposter läses via RumDataContext. Fixturen används bara
// för rumsfakta och av demo-sidan.
import { rum, atgarder, tidslinjeposter, rumsfakta } from "./fixtures";
import { hamta, type HusProfil } from "./hemStore";
import type { Atgard, Person, Rum, Rumsfakta, Tidslinjepost } from "./types";

export function getHus(): HusProfil {
  return hamta().hus;
}

export function getPersoner(): Person[] {
  return hamta().personer;
}

export function getPerson(personId: string) {
  return getPersoner().find((person) => person.id === personId);
}

/**
 * Den som använder appen. Det finns ingen inloggning (Profil och konto ritas när
 * autentisering är vald) — det är den som gick igenom onboardingen och skrev sitt
 * namn i steg 3. Utan onboarding: "Du".
 */
export function getAktuellPerson(): Person {
  const { personer, aktuellPersonId } = hamta();
  return personer.find((p) => p.id === aktuellPersonId) ?? personer[0];
}

/** "Lisa", "Lisa och Anton", "Lisa, Anton och Maja". */
export function uppraknaNamn(namn: string[]): string {
  if (namn.length <= 1) return namn.join("");
  return `${namn.slice(0, -1).join(", ")} och ${namn[namn.length - 1]}`;
}

export function getRum(): Rum[] {
  return rum;
}

export function getRumById(rumId: string) {
  return rum.find((r) => r.id === rumId);
}

export function getRumGrupperat() {
  return {
    inne: rum.filter((r) => r.grupp === "inne"),
    huskropp: rum.filter((r) => r.grupp === "huskropp"),
  };
}

export function getAtgarder(): Atgard[] {
  return atgarder;
}

export function getAtgarderForRum(rumId: string): Atgard[] {
  return atgarder.filter((a) => a.rumId === rumId);
}

export function getAtgardById(atgardId: string): Atgard | undefined {
  return atgarder.find((a) => a.id === atgardId);
}

export function getOppnaAtgarder(): Atgard[] {
  return atgarder.filter((a) => a.tillstand !== "klar");
}

export function getTidslinjeposter(): Tidslinjepost[] {
  return tidslinjeposter;
}

export function getTidslinjeposterForRum(rumId: string): Tidslinjepost[] {
  return tidslinjeposter.filter((post) => post.rumId === rumId);
}

export function getRumsfaktaForRum(rumId: string) {
  return rumsfakta.filter((fakta) => fakta.rumId === rumId);
}

/**
 * Vad ett rum bär av kopplingar — grunden för borttagningsblockeringen i
 * skärm 21 (Steg 6). Ett rum med minst en koppling går inte att ta bort.
 */
export function raknaRumskopplingar(rumId: string) {
  return {
    atgarder: getAtgarderForRum(rumId).length,
    tidslinjeposter: getTidslinjeposterForRum(rumId).length,
  };
}

function garantiAr(garantidatum: string | null): number | null {
  if (!garantidatum) return null;
  const ar = Number.parseInt(garantidatum.slice(0, 4), 10);
  return Number.isNaN(ar) ? null : ar;
}

/**
 * Tidslinjeposter (typ åtgärd) med en garanti som fortfarande löper. Tar
 * emot posterna explicit så siffran räknas på RumDataContexts levande
 * tillstånd, inte fixturen.
 */
export function beraknaAktivaGarantier(poster: Tidslinjepost[], referensAr: number): Tidslinjepost[] {
  return poster.filter((post) => {
    if (post.typ !== "atgard") return false;
    const ar = garantiAr(post.garantidatum);
    return ar !== null && ar >= referensAr;
  });
}

/** "Lagt på huset i år" (skärm 15) — summan av kostnad för ett givet år. */
export function beraknaSummaSpenderat(poster: Tidslinjepost[], ar: number): number {
  return poster
    .filter((post) => post.typ === "atgard" && post.datum.startsWith(String(ar)))
    .reduce((summa, post) => summa + (post.typ === "atgard" ? (post.kostnad ?? 0) : 0), 0);
}

const MANADSNAMN = [
  "januari", "februari", "mars", "april", "maj", "juni",
  "juli", "augusti", "september", "oktober", "november", "december",
];

/** "December" för "2026-12", "Januari 2027" när året inte är iAr — Plans "Per månad". */
export function manadsrubrik(arOchManad: string, iAr: string): string {
  const namn = manadFranDatum(arOchManad);
  const versal = namn.charAt(0).toUpperCase() + namn.slice(1);
  return arOchManad.slice(0, 4) === iAr ? versal : `${versal} ${arOchManad.slice(0, 4)}`;
}

function manadFranDatum(datum: string): string {
  const manadIndex = Number.parseInt(datum.slice(5, 7), 10) - 1;
  return MANADSNAMN[manadIndex] ?? datum;
}

/** "14 juni" — används av skärm 23:s "Klart · …"-etikett. */
export function formateraDagOchManad(datum: Date): string {
  return `${datum.getDate()} ${MANADSNAMN[datum.getMonth()]}`;
}

/**
 * "idag", "igår", "för 3 dagar sedan" eller "14 juni" — när något lades till
 * (förslagskortets avsändarrad, skärm 1). datum är "YYYY-MM-DD".
 */
export function formateraNarTillagd(datum: string, idag = new Date()): string {
  const [ar, manad, dag] = datum.split("-").map(Number);
  const dagar = Math.round(
    (Date.UTC(idag.getFullYear(), idag.getMonth(), idag.getDate()) - Date.UTC(ar, manad - 1, dag)) / 86_400_000,
  );
  if (dagar <= 0) return "idag";
  if (dagar === 1) return "igår";
  if (dagar < 7) return `för ${dagar} dagar sedan`;
  return formateraDagOchManad(new Date(ar, manad - 1, dag));
}

/** "12 maj" respektive "18 mars" — Tidslinjens postdatum (skärm 15). */
export function formateraTidslinjedatum(datum: string): string {
  const dag = Number.parseInt(datum.slice(8, 10), 10);
  const manad = manadFranDatum(datum);
  return Number.isNaN(dag) ? manad : `${dag} ${manad}`;
}

/** "1970-talet" — skärm 3 och 18:s "Vanligt i en villa från …". */
export function artionde(byggar: number): string {
  return `${Math.floor(byggar / 10) * 10}-talet`;
}

/** En "för gammal"-tröskel (BYGGREGLER §3: varningsfärg på inaktuella fakta). */
export function faktaArForGammal(fakta: Rumsfakta, referensAr = 2026): boolean {
  if (!fakta.kallaEllerAr) return false;
  const ar = Number.parseInt(fakta.kallaEllerAr.slice(0, 4), 10);
  return !Number.isNaN(ar) && referensAr - ar > 5;
}

export type RumSekundartext = { text: string; variant: "normal" | "varning" | "positiv" };

/**
 * Rum-flikens sekundärrad (skärm 13): nästa åtgärd eller "senast gjort" —
 * aldrig tomt. Tar emot listorna explicit så samma funktion kan
 * användas mot både den statiska fixturen och RumDataContexts levande
 * tillstånd (efter att uppgifter flyttats).
 */
export function beraknaRumSekundartext(
  rumId: string,
  alla: { atgarder: Atgard[]; tidslinjeposter: Tidslinjepost[] },
): RumSekundartext {
  const oppna = alla.atgarder.filter((a) => a.rumId === rumId && a.tillstand !== "klar");

  const bekraftad = oppna[0];
  if (bekraftad) {
    return {
      text: `${bekraftad.rubrik} · ${bekraftad.prioritet}`,
      variant: bekraftad.prioritet === "Prio 1" ? "varning" : "normal",
    };
  }

  const poster = alla.tidslinjeposter
    .filter((p) => p.rumId === rumId)
    .sort((a, b) => (a.datum < b.datum ? 1 : -1));
  if (poster.length > 0) {
    return {
      text: `Senast: ${poster[0].rubrik}, ${manadFranDatum(poster[0].datum)}`,
      variant: "positiv",
    };
  }

  const fakta = getRumsfaktaForRum(rumId).find((f) => f.kand);
  if (fakta) {
    return { text: `${fakta.nyckel}: ${fakta.varde}`, variant: "normal" };
  }

  return { text: "Inget planerat", variant: "normal" };
}
