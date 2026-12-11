// Skärm 18 — förslagslistan är en enkel tumregel baserad på bostadstyp, inte
// kopplad till den redan seedade hushållsdatan (BYGGREGLER §6 låser den).
import type { Bostadstyp, RumsTyp, Vaning } from "./types";

export type RumForslag = {
  namn: string;
  typ: RumsTyp;
  vaning: Vaning;
  ifyllt: boolean;
};

const GRUNDRUM: RumForslag[] = [
  { namn: "Hall", typ: "hall", vaning: "entreplan", ifyllt: true },
  { namn: "Vardagsrum", typ: "vardagsrum", vaning: "entreplan", ifyllt: true },
  { namn: "Kök", typ: "kok", vaning: "entreplan", ifyllt: true },
  { namn: "Badrum", typ: "badrum", vaning: "entreplan", ifyllt: true },
  { namn: "Sovrum", typ: "sovrum", vaning: "overvaning", ifyllt: true },
];

const HUS_MED_TOMT: RumForslag[] = [
  { namn: "Tvättstuga", typ: "annat", vaning: "kallare", ifyllt: true },
  { namn: "Källare", typ: "annat", vaning: "kallare", ifyllt: true },
  { namn: "Trädgård", typ: "utomhus", vaning: "utomhus", ifyllt: true },
  { namn: "Gillestuga", typ: "vardagsrum", vaning: "kallare", ifyllt: false },
  { namn: "Garage", typ: "garage", vaning: "utomhus", ifyllt: false },
];

/** Förvald checklista — "appen gissar, du rättar" (docs/DESIGN_HANDOFF.md, onboardingens princip). */
export function foreslagnaRum(bostadstyp: Bostadstyp): RumForslag[] {
  if (bostadstyp === "lagenhet") {
    return [...GRUNDRUM, { namn: "Källare", typ: "annat", vaning: "kallare", ifyllt: false }];
  }
  return [...GRUNDRUM, ...HUS_MED_TOMT];
}
