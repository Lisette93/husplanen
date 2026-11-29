// Hushållets data, sparad i localStorage så att den finns kvar vid omladdning.
// Appen har ingen databas än (BUILD_PLAN, "Databasen" — en separat uppgift), så
// datan finns bara i den här webbläsaren. /aterstall rensar den.
//
// Läses med useSyncExternalStore (RumDataContext): servern och hydreringen ser
// TOM, därefter läser klienten det sparade. Appen startar tom — fixturen i
// lib/fixtures.ts används inte längre som startdata.
import type { Atgard, Bostadstyp, Byggarsspann, Klimatzon, Person, Prioritet, Rum, Syssla, Tidslinjepost } from "./types";

/** Det onboardingen vet om huset (skärm 17). Adress, ort och boyta frågas inte efter. */
export type HusProfil = {
  bostadstyp: Bostadstyp;
  /** Byggårsspannet från före RITE-omgång 2, då byggåret valdes som intervall. */
  byggarsspann?: Byggarsspann;
  /** Byggåret; saknas när man svarat "Vet inte". */
  byggar?: number;
  klimatzon: Klimatzon;
};

export type HemData = {
  hus: HusProfil;
  personer: Person[];
  aktuellPersonId: string;
  rum: Rum[];
  atgarder: Atgard[];
  tidslinjeposter: Tidslinjepost[];
  sysslor: Syssla[];
};

/** Avatarfärgerna i den ordning personerna läggs till. */
const AVATARFARGER = ["#3A5A40", "#A34E26", "#7A5E4C", "#2C2416"];

export function nyPerson(namn: string, index: number): Person {
  const rent = namn.trim();
  return {
    id: `person-${index}-${Math.random().toString(36).slice(2, 7)}`,
    namn: rent,
    initial: rent.charAt(0).toUpperCase() || "?",
    avatarfarg: AVATARFARGER[index % AVATARFARGER.length],
    notiser: true,
  };
}

export const STANDARDHUS: HusProfil = { bostadstyp: "villa", klimatzon: 3 };

const DU: Person = { id: "du", namn: "Du", initial: "D", avatarfarg: AVATARFARGER[0], notiser: true };

export const TOM: HemData = {
  hus: STANDARDHUS,
  personer: [DU],
  aktuellPersonId: DU.id,
  rum: [],
  atgarder: [],
  tidslinjeposter: [],
  sysslor: [],
};

const NYCKEL = "husplanen.data";
const lyssnare = new Set<() => void>();
let data: HemData | null = null;

function las(): HemData {
  if (data) return data;
  try {
    const sparat = window.localStorage.getItem(NYCKEL);
    data = sparat ? uppgradera({ ...TOM, ...(JSON.parse(sparat) as Partial<HemData>) }) : TOM;
  } catch {
    data = TOM;
  }
  return data;
}

/** Prioriteterna hette Gör snart, Planera in och Kan vänta före RITE-omgång 2. */
const GAMLA_PRIORITETER: Record<string, Prioritet> = {
  "Gör snart": "Prio 1",
  "Planera in": "Prio 2",
  "Kan vänta": "Prio 3",
};

/**
 * Äldre sparad data: förslag från före borttagningen av bekräftelsekön blir
 * vanliga åtgärder, och de gamla prioritetsnamnen blir Prio 1–3.
 */
function uppgradera(sparat: HemData): HemData {
  const atgarder = sparat.atgarder.map((a) => ({
    ...a,
    tillstand: (a.tillstand as string) === "foreslagen" ? ("bekraftad" as const) : a.tillstand,
    prioritet: GAMLA_PRIORITETER[a.prioritet] ?? a.prioritet,
  }));
  return { ...sparat, atgarder };
}

export function prenumerera(lyssnare_: () => void) {
  lyssnare.add(lyssnare_);
  return () => {
    lyssnare.delete(lyssnare_);
  };
}

export const hamta = las;
export const hamtaPaServern = () => TOM;

/** Ersätter all sparad data (/testhus). Följs av en omladdning, så ingen behöver meddelas. */
export function skrivHemData(ny: HemData) {
  data = ny;
  window.localStorage.setItem(NYCKEL, JSON.stringify(ny));
}

/** Uppdaterar datan, sparar den och meddelar React. Synkron, så att ett nytt id kan användas direkt. */
export function uppdatera(andring: (forra: HemData) => HemData) {
  data = andring(las());
  try {
    window.localStorage.setItem(NYCKEL, JSON.stringify(data));
  } catch {
    // Utan lagring finns datan kvar i minnet tills sidan laddas om.
  }
  lyssnare.forEach((l) => l());
}

/** "1970-talet" (eller ett äldre sparat spann som "1950–1975") — till "Vanligt i en villa från …". Null vid "Vet inte". */
export function husetsAlder(hus: HusProfil): string | null {
  if (hus.byggar) return `${Math.floor(hus.byggar / 10) * 10}-talet`;
  if (hus.byggarsspann) return hus.byggarsspann.charAt(0).toLowerCase() + hus.byggarsspann.slice(1);
  return null;
}
