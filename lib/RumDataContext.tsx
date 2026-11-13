"use client";

import { createContext, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { hamta, hamtaPaServern, prenumerera, uppdatera, type HemData, type HusProfil } from "./hemStore";
import type { Atgard, Avsandare, Insats, Person, Prioritet, Rum, RumsTyp, Syssla, Tidslinjepost, Vaning } from "./types";

export type NyttRumIndata = {
  namn: string;
  typ: RumsTyp;
  vaning: Vaning;
};

/** Distribuerar Omit över unionen så varje varupptyps egna fält behålls. */
type UtanId<T> = T extends Tidslinjepost ? Omit<T, "id"> : never;
export type NyTidslinjepost = UtanId<Tidslinjepost>;

/** Skärm 4 — det stubbade sorteringsresultatet, innan 9.5 kopplar in en riktig modell. */
export type NyForeslagenAtgard = {
  rubrik: string;
  motivering: string;
  rumId: string;
  prioritet: Prioritet;
  insats: Insats;
  tidsuppskattning: string;
  avsandare: Avsandare;
};

/** Ändra-dialogen: rum, prioritet och det valfria "När?"-datumet (null tar bort det). */
export type AtgardsAndring = { rumId: string; prioritet: Prioritet; narDatum: string | null };

type RumDataContextValue = {
  /**
   * Onboardingens avslut: ersätter allt med det nya hushållet (hus och personer)
   * och tomma listor. Rummen och förslagen läggs till efteråt med skapaRum och
   * laggTillForeslagnaAtgarder.
   */
  startaHushall: (hus: HusProfil, personer: Person[]) => void;
  rum: Rum[];
  atgarder: Atgard[];
  tidslinjeposter: Tidslinjepost[];
  sysslor: Syssla[];
  skapaSyssla: (syssla: Omit<Syssla, "id" | "avbockade">) => void;
  /** Bockar av, eller ångrar, ett enskilt tillfälle av en syssla. */
  vaxlaTillfalle: (sysslaId: string, datum: string) => void;
  bekraftaAtgard: (atgardId: string) => void;
  markeraAtgardKlar: (atgardId: string) => void;
  vaxlaForarbete: (atgardId: string, punkt: string) => void;
  tilldelaAtgard: (atgardId: string, personIds: string[]) => void;
  avtilldelaPerson: (atgardId: string, personId: string) => void;
  skapaRum: (indata: NyttRumIndata) => string;
  uppdateraRum: (rumId: string, indata: NyttRumIndata) => void;
  taBortRum: (rumId: string) => void;
  /**
   * "pagar" medan appen går till /plan efter Ta bort rum — rummets sidor visar då
   * ingenting (QA-R3-03). "klar" när Plan har visats — rummets sidor, om man går
   * framåt till dem, säger att rummet är borttaget (QA-R3b-01).
   */
  borttagning: (rumId: string) => "pagar" | "klar" | null;
  /** Anropas av Plan när den visas: borttagningen är framme. */
  avslutaBorttagning: () => void;
  flyttaAtgard: (atgardId: string, tillRumId: string) => void;
  andraRumOchPrioritet: (atgardId: string, andring: AtgardsAndring) => void;
  flyttaAlltFranRum: (franRumId: string, tillRumId: string) => void;
  raknaRumskopplingar: (rumId: string) => { atgarder: number; tidslinjeposter: number };
  laggTillTidslinjepost: (post: NyTidslinjepost) => void;
  laggTillForeslagnaAtgarder: (forslag: NyForeslagenAtgard[]) => void;
  laggTillBekraftadAtgard: (atgard: NyForeslagenAtgard) => string;
};

const RumDataContext = createContext<RumDataContextValue | null>(null);

function nyttRumId(namn: string): string {
  const bas = namn
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `${bas || "rum"}-${Math.random().toString(36).slice(2, 7)}`;
}

/** Utomhus våning hör till huskroppen — de fyra formulären (skärm 20/21) frågar aldrig om grupp. */
function grupperaEfterVaning(vaning: Vaning) {
  return vaning === "utomhus" ? ("huskropp" as const) : ("inne" as const);
}

/** Ändrar en lista i den sparade datan, med samma form som en useState-setter. */
function setterFor<K extends "rum" | "atgarder" | "tidslinjeposter" | "sysslor">(nyckel: K) {
  return (andring: (forra: HemData[K]) => HemData[K]) =>
    uppdatera((d) => ({ ...d, [nyckel]: andring(d[nyckel]) }));
}
const setRum = setterFor("rum");
const setAtgarder = setterFor("atgarder");
const setTidslinjeposter = setterFor("tidslinjeposter");
const setSysslor = setterFor("sysslor");

const prenumereraInte = () => () => {};

export function RumDataProvider({ children }: { children: ReactNode }) {
  // Hus och personer läses via lib/data.ts (getHus, getPersoner, getAktuellPerson). Bara
  // startaHushall ändrar dem, och den byter samtidigt ut listorna nedan — så alla som
  // använder kontexten renderas om.
  const { rum, atgarder, tidslinjeposter, sysslor } = useSyncExternalStore(
    prenumerera,
    hamta,
    hamtaPaServern,
  );
  // Datan finns bara i webbläsaren. Servern och hydreringen ser en tom app, så tills
  // det sparade är läst visas ingenting — hellre en tom yta än tomma lägen som blinkar.
  const laddad = useSyncExternalStore(prenumereraInte, () => true, () => false);
  const [borttagnaRumIds, setBorttagnaRumIds] = useState<string[]>([]);
  const [rumPaVagBort, setRumPaVagBort] = useState<string | null>(null);

  const value = useMemo<RumDataContextValue>(() => {
    function startaHushall(nyttHus: HusProfil, nyaPersoner: Person[]) {
      uppdatera(() => ({
        hus: nyttHus,
        personer: nyaPersoner,
        aktuellPersonId: nyaPersoner[0].id,
        rum: [],
        atgarder: [],
        tidslinjeposter: [],
        sysslor: [],
      }));
    }

    function skapaSyssla(ny: Omit<Syssla, "id" | "avbockade">) {
      setSysslor((forra) => [...forra, { ...ny, id: `syssla-${Math.random().toString(36).slice(2, 9)}`, avbockade: [] }]);
    }

    function vaxlaTillfalle(sysslaId: string, datum: string) {
      setSysslor((forra) =>
        forra.map((s) =>
          s.id !== sysslaId
            ? s
            : {
                ...s,
                avbockade: s.avbockade.includes(datum)
                  ? s.avbockade.filter((d) => d !== datum)
                  : [...s.avbockade, datum],
              },
        ),
      );
    }

    function bekraftaAtgard(atgardId: string) {
      setAtgarder((forra) =>
        forra.map((a) => (a.id === atgardId ? { ...a, tillstand: "bekraftad" } : a)),
      );
    }

    /** Ett förslag som markeras klar räknas som bekräftat — det går förbi kön (klar följer på bekräftad). */
    function markeraAtgardKlar(atgardId: string) {
      setAtgarder((forra) =>
        forra.map((a) => (a.id === atgardId ? { ...a, tillstand: "klar" } : a)),
      );
    }

    /** Uppgiftsdetaljens förarbetslista — kryssen ligger i state så de finns kvar när man går tillbaka (QA-17). */
    function vaxlaForarbete(atgardId: string, punkt: string) {
      setAtgarder((forra) =>
        forra.map((a) => {
          if (a.id !== atgardId) return a;
          const avbockat = a.avbockatForarbete ?? [];
          return {
            ...a,
            avbockatForarbete: avbockat.includes(punkt)
              ? avbockat.filter((p) => p !== punkt)
              : [...avbockat, punkt],
          };
        }),
      );
    }

    /** Ett förslag som tilldelas räknas som bekräftat, oavsett var det tilldelas ifrån. */
    function tilldelaAtgard(atgardId: string, personIds: string[]) {
      setAtgarder((forra) =>
        forra.map((a) =>
          a.id === atgardId
            ? {
                ...a,
                tilldeladePersonIds: personIds,
                tillstand: a.tillstand === "foreslagen" ? "bekraftad" : a.tillstand,
              }
            : a,
        ),
      );
    }

    /** Skärm 16, "Inte jag": lämnar tilldelningen utan bekräftelsedialog — åtgärden ligger kvar bekräftad i Plan. */
    function avtilldelaPerson(atgardId: string, personId: string) {
      setAtgarder((forra) =>
        forra.map((a) =>
          a.id === atgardId
            ? { ...a, tilldeladePersonIds: a.tilldeladePersonIds.filter((id) => id !== personId) }
            : a,
        ),
      );
    }

    function skapaRum(indata: NyttRumIndata) {
      const id = nyttRumId(indata.namn);
      setRum((forra) => [
        ...forra,
        {
          id,
          husId: "hus",
          namn: indata.namn,
          typ: indata.typ,
          vaning: indata.vaning,
          grupp: grupperaEfterVaning(indata.vaning),
        },
      ]);
      return id;
    }

    function uppdateraRum(rumId: string, indata: NyttRumIndata) {
      setRum((forra) =>
        forra.map((r) =>
          r.id === rumId
            ? { ...r, namn: indata.namn, typ: indata.typ, vaning: indata.vaning, grupp: grupperaEfterVaning(indata.vaning) }
            : r,
        ),
      );
    }

    function taBortRum(rumId: string) {
      setRum((forra) => forra.filter((r) => r.id !== rumId));
      setBorttagnaRumIds((forra) => [...forra, rumId]);
      setRumPaVagBort(rumId);
    }

    function borttagning(rumId: string) {
      if (rumId === rumPaVagBort) return "pagar" as const;
      return borttagnaRumIds.includes(rumId) ? ("klar" as const) : null;
    }

    function avslutaBorttagning() {
      setRumPaVagBort(null);
    }

    function flyttaAtgard(atgardId: string, tillRumId: string) {
      setAtgarder((forra) => forra.map((a) => (a.id === atgardId ? { ...a, rumId: tillRumId } : a)));
      setTidslinjeposter((forra) =>
        forra.map((p) => (p.typ === "atgard" && p.atgardId === atgardId ? { ...p, rumId: tillRumId } : p)),
      );
    }

    /** Ändra-dialogen (förslagskortet och uppgiftsdetaljen): rum, prioritet och "När?". */
    function andraRumOchPrioritet(atgardId: string, andring: AtgardsAndring) {
      flyttaAtgard(atgardId, andring.rumId);
      setAtgarder((forra) =>
        forra.map((a) =>
          a.id === atgardId
            ? { ...a, prioritet: andring.prioritet, narDatum: andring.narDatum ?? undefined }
            : a,
        ),
      );
    }

    function flyttaAlltFranRum(franRumId: string, tillRumId: string) {
      setAtgarder((forra) => forra.map((a) => (a.rumId === franRumId ? { ...a, rumId: tillRumId } : a)));
      setTidslinjeposter((forra) => forra.map((p) => (p.rumId === franRumId ? { ...p, rumId: tillRumId } : p)));
    }

    function raknaRumskopplingar(rumId: string) {
      return {
        atgarder: atgarder.filter((a) => a.rumId === rumId).length,
        tidslinjeposter: tidslinjeposter.filter((p) => p.rumId === rumId).length,
      };
    }

    function laggTillTidslinjepost(post: NyTidslinjepost) {
      const id = `tp-${Math.random().toString(36).slice(2, 9)}`;
      setTidslinjeposter((forra) => [{ ...post, id } as Tidslinjepost, ...forra]);
    }

    /** Skärm 4, avslutet av dumpflödet — landar i samma bekräftelsekö som skärm 1. */
    function laggTillForeslagnaAtgarder(forslag: NyForeslagenAtgard[]) {
      const nu = new Date().toISOString().slice(0, 10);
      setAtgarder((forra) => [
        ...forra,
        ...forslag.map((f, index) => ({
          ...f,
          id: `atgard-dump-${Date.now()}-${index}`,
          forarbetslista: [],
          tilldeladePersonIds: [],
          tillstand: "foreslagen" as const,
          skapadDatum: nu,
        })),
      ]);
    }

    /** Rumsdetaljens "Lägg till som åtgärd" (Fakta) — hamnar bekräftad i Plan direkt. */
    function laggTillBekraftadAtgard(ny: NyForeslagenAtgard) {
      const id = `atgard-fakta-${Date.now()}`;
      setAtgarder((forra) => [
        ...forra,
        {
          ...ny,
          id,
          forarbetslista: [],
          tilldeladePersonIds: [],
          tillstand: "bekraftad",
          skapadDatum: new Date().toISOString().slice(0, 10),
        },
      ]);
      return id;
    }

    return {
      startaHushall,
      rum,
      atgarder,
      tidslinjeposter,
      sysslor,
      skapaSyssla,
      vaxlaTillfalle,
      bekraftaAtgard,
      markeraAtgardKlar,
      vaxlaForarbete,
      tilldelaAtgard,
      avtilldelaPerson,
      skapaRum,
      uppdateraRum,
      taBortRum,
      borttagning,
      avslutaBorttagning,
      flyttaAtgard,
      andraRumOchPrioritet,
      flyttaAlltFranRum,
      raknaRumskopplingar,
      laggTillTidslinjepost,
      laggTillForeslagnaAtgarder,
      laggTillBekraftadAtgard,
    };
  }, [rum, atgarder, tidslinjeposter, sysslor, borttagnaRumIds, rumPaVagBort]);

  return (
    <RumDataContext.Provider value={value}>
      {laddad ? children : <main className="flex flex-1 flex-col" />}
    </RumDataContext.Provider>
  );
}

export function useRumData() {
  const context = useContext(RumDataContext);
  if (!context) throw new Error("useRumData måste användas inuti RumDataProvider");
  return context;
}
