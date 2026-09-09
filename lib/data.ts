// Enda platsen som läser fixturen. Byts mot riktiga databasanrop den dagen
// Neon-uppsättningen (en separat uppgift) finns på plats.
import { hus, personer, rum, atgarder, tidslinjeposter, rumsfakta } from "./fixtures";
import type { Rum, Atgard, Tidslinjepost } from "./types";

export function getHus() {
  return hus;
}

export function getPersoner() {
  return personer;
}

export function getPerson(personId: string) {
  return personer.find((person) => person.id === personId);
}

/**
 * TILLFÄLLIG STUBB: appen har ingen inloggning än (README, "Utanför det här
 * handoffet" — Profil och konto ritas när autentisering är vald). Skärmar
 * som beror på vem som tittar (2, 16) utgår tills vidare från Karl —
 * hushållets icke-planerare, precis som skärm 2 är annoterad "utan
 * planerarrätt". Byt ut den dagen inloggning finns.
 */
export function getAktuellPerson() {
  return getPerson("karl")!;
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

/** Tidslinjeposter (typ åtgärd) med en garanti som fortfarande löper. */
export function getAktivaGarantier(referensAr = 2026): Tidslinjepost[] {
  return tidslinjeposter.filter((post) => {
    if (post.typ !== "atgard") return false;
    const ar = garantiAr(post.garantidatum);
    return ar !== null && ar >= referensAr;
  });
}

/** "Lagt på huset i år" (skärm 15) — summan av kostnad för ett givet år. */
export function getSummaSpenderat(ar: number): number {
  return tidslinjeposter
    .filter((post) => post.typ === "atgard" && post.datum.startsWith(String(ar)))
    .reduce((summa, post) => summa + (post.typ === "atgard" ? (post.kostnad ?? 0) : 0), 0);
}
