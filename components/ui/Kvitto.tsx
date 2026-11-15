"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  hamtaKvitto,
  hamtaKvittoPaServern,
  prenumereraPaKvitto,
  stangKvitto,
  type KvittoMeddelande,
} from "@/lib/kvitto";

const VISAS_MS = 6000;

/** Sidor med en "+"-knapp (FAB på bottom-24, 56 px hög) — där ligger bekräftelsen ovanför den (QA-R8-01). */
const SIDOR_MED_FAB = new Set(["/tidslinje", "/kalender"]);

/**
 * Bekräftelsen längst ner, ovanför bottennavigeringen. role="status" finns
 * alltid i DOM:en, så att skärmläsare läser upp texten när den byts.
 */
export function Kvitto() {
  const kvitto = useSyncExternalStore(prenumereraPaKvitto, hamtaKvitto, hamtaKvittoPaServern);
  const ovanforFab = SIDOR_MED_FAB.has(usePathname());
  return (
    <div
      role="status"
      className={`pointer-events-none fixed inset-x-0 z-20 mx-auto flex w-full max-w-[390px] justify-center px-5 ${
        ovanforFab ? "bottom-40" : "bottom-24"
      }`}
    >
      {kvitto && <KvittoRuta key={kvitto.id} kvitto={kvitto} />}
    </div>
  );
}

/**
 * Försvinner efter 6 s, men tiden står still så länge pekaren är över rutan
 * eller den har fokus (WCAG 2.2.1), och den går att stänga. En ny ruta per
 * kvitto (key), så att varje kvitto får hela tiden och ingen paus ligger kvar.
 */
function KvittoRuta({ kvitto }: { kvitto: KvittoMeddelande }) {
  const [pausad, setPausad] = useState(false);
  const kvarMs = useRef(VISAS_MS);

  useEffect(() => {
    if (pausad) return;
    const start = Date.now();
    const id = setTimeout(() => stangKvitto(kvitto.id), kvarMs.current);
    return () => {
      clearTimeout(id);
      kvarMs.current -= Date.now() - start;
    };
  }, [kvitto.id, pausad]);

  return (
    <div
      onMouseEnter={() => setPausad(true)}
      onMouseLeave={() => setPausad(false)}
      onFocus={() => setPausad(true)}
      onBlur={() => setPausad(false)}
      className="pointer-events-auto flex w-full items-center gap-2 rounded-beslut bg-mork py-1 pr-1 pl-4 text-[13.5px] text-bakgrund shadow-[0_8px_20px_rgba(0,0,0,.25)]"
    >
      <span className="flex-1 py-2.5">{kvitto.text}</span>
      <button
        type="button"
        onClick={() => stangKvitto(kvitto.id)}
        aria-label="Stäng"
        className="flex h-11 w-11 shrink-0 items-center justify-center text-lg text-bakgrund"
      >
        ×
      </button>
    </div>
  );
}
