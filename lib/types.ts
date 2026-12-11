// Datamodell enligt docs/DESIGN_HANDOFF.md ("Tillstånd och data") och docs/BYGGREGLER.md §6.

export type Bostadstyp = "villa" | "radhus" | "lagenhet";

export type Byggarsspann =
  | "Före 1950"
  | "1950–1975"
  | "1976–1990"
  | "1991–2005"
  | "Efter 2005";

export type Klimatzon = 1 | 2 | 3 | 4;

export type Hus = {
  id: string;
  adress: string;
  ort: string;
  byggar: number;
  boyta: number;
  bostadstyp: Bostadstyp;
  byggarsspann: Byggarsspann;
  klimatzon: Klimatzon;
  delningskod: string;
};

export type Person = {
  id: string;
  namn: string;
  initial: string;
  avatarfarg: string;
  /** Minimal stub tills en skärm kräver mer detaljerade notisinställningar. */
  notiser: boolean;
};

export type RumsGrupp = "inne" | "huskropp";

export type RumsTyp =
  | "kok"
  | "badrum"
  | "sovrum"
  | "vardagsrum"
  | "hall"
  | "utomhus"
  | "garage"
  | "annat";

export type Vaning = "entreplan" | "overvaning" | "kallare" | "utomhus";

export type Rum = {
  id: string;
  husId: string;
  namn: string;
  grupp: RumsGrupp;
  typ: RumsTyp;
  vaning: Vaning;
};

export type Prioritet = "Prio 1" | "Prio 2" | "Prio 3";
export type Insats = "Liten insats" | "Medel insats" | "Stor insats";
/** Uppskattad kostnad i hela kronor, t.ex. { min: 500, max: 1500 }. */
export type Kostnadsintervall = { min: number; max: number };
/** Det som läggs till hamnar direkt i Plan som "bekraftad" — det finns ingen bekräftelsekö. */
export type AtgardTillstand = "bekraftad" | "klar";

export type Avsandare = { typ: "person"; personId: string } | { typ: "app" };

export type Atgard = {
  id: string;
  rubrik: string;
  motivering: string;
  rumId: string;
  prioritet: Prioritet;
  insats: Insats;
  tidsuppskattning: string;
  /** Uppskattad kostnad (AI:n eller Ändra-dialogen). Saknas på äldre åtgärder. */
  uppskattadKostnad?: Kostnadsintervall;
  /** Sant när användaren själv valt tiden (snabbpanelen) — "Bedöm igen" behåller den då (QA-R13-04). */
  egenTid?: boolean;
  /** Sant när användaren själv valt kostnaden (snabbpanelen eller Ändra) — "Bedöm igen" behåller den då. */
  egenKostnad?: boolean;
  /** AI:ns följdfråga när sammanhanget kan ändra prioriteten ("Läcker det in just nu?"). */
  foljdfraga?: string;
  /** Hushållets svar på följdfrågan, efter "Bedöm igen". */
  foljdsvar?: string;
  forarbetslista: string[];
  /** De punkter i forarbetslista som bockats av (skärm 2). */
  avbockatForarbete?: string[];
  tilldeladePersonIds: string[];
  avsandare: Avsandare;
  tillstand: AtgardTillstand;
  skapadDatum: string;
  /** Dagen åtgärden markerades klar ("YYYY-MM-DD") — Hems "N klara den här månaden". */
  klarDatum?: string;
  /** "När?" — valfritt datum då åtgärden ska göras ("YYYY-MM-DD"). Sätts i Ändra-dialogen och syns i Kalender. */
  narDatum?: string;
};

export type Upprepning =
  | "varje-vecka"
  | "varannan-vecka"
  | "varje-manad"
  | "var-tredje-manad"
  | "varje-halvar"
  | "varje-ar";

/** Återkommande syssla (soptunnan, brandvarnarbatteriet) — skapas med "+" i Kalender. */
export type Syssla = {
  id: string;
  titel: string;
  upprepning: Upprepning;
  /** Varje och varannan vecka: 1 = måndag … 7 = söndag. Räknas ut från startDatum. */
  veckodag?: number;
  /** Månad, kvartal, halvår och år: dag 1–31 (sista dagen i kortare månader). Räknas ut från startDatum. */
  dagIManaden?: number;
  /** Första gången ("YYYY-MM-DD"). Månadsintervallen räknas från den här månaden. */
  startDatum: string;
  /** Vem som gör den; null = ingen särskild. */
  personId: string | null;
  /** Datum för de tillfällen som bockats av. */
  avbockade: string[];
};

type TidslinjepostBas = {
  id: string;
  datum: string;
  rumId: string;
  rubrik: string;
};

export type TidslinjepostAtgard = TidslinjepostBas & {
  typ: "atgard";
  kostnad: number | null;
  leverantor: string | null;
  garantidatum: string | null;
  kvitto: boolean;
  /** Filnamn på bifogade dokument (kvitton, intyg) — sökbara i Tidslinjen. */
  dokument?: string[];
  foton: number;
  utforarePersonId: string | null;
  kalla: "uppgift" | "manuell";
  /** Satt när kalla === "uppgift". */
  atgardId?: string;
};

export type TidslinjepostHandelse = TidslinjepostBas & {
  typ: "handelse";
  noteradAvPersonId: string;
};

export type Tidslinjepost = TidslinjepostAtgard | TidslinjepostHandelse;

export type Rumsfakta = {
  id: string;
  rumId: string;
  nyckel: string;
  /** När kand är false: en fråga att fylla i (t.ex. "Vet ni? ..."), visas streckat med "Fyll i". */
  varde: string | null;
  kallaEllerAr: string | null;
  garantidatum: string | null;
  kand: boolean;
};
