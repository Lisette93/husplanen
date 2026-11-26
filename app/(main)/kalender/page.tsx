"use client";

import Link from "next/link";
import { Fack } from "@/components/ui/Fack";
import { Tid } from "@/components/ui/Tid";
import { SysslaRad } from "@/components/kalender/SysslaRad";
import { formateraTidslinjedatum, getPerson } from "@/lib/data";
import { idag, nastaTillfalle, plusDagar, tillfallen, UPPREPNING_TEXT, veckodagFor, VECKODAGAR } from "@/lib/kalender";
import { useRumData } from "@/lib/RumDataContext";
import type { Atgard, Syssla } from "@/lib/types";

const DAGAR_FRAMAT = 28;

type Dag = { datum: string; atgarder: Atgard[]; sysslor: Syssla[] };

/** "Idag · torsdag 13 november", "Imorgon · …", annars "lördag 15 november". */
function dagrubrik(datum: string, forsta: string): string {
  const namn = `${VECKODAGAR[veckodagFor(datum) - 1]} ${formateraTidslinjedatum(datum)}`;
  if (datum === forsta) return `Idag · ${namn}`;
  if (datum === plusDagar(forsta, 1)) return `Imorgon · ${namn}`;
  return namn.charAt(0).toUpperCase() + namn.slice(1);
}

/** "nästa gång idag", "nästa gång imorgon", annars "nästa gång lördag 15 november". */
function nastaText(datum: string | null, forsta: string): string {
  if (!datum) return "ingen planerad";
  if (datum === forsta) return "nästa gång idag";
  if (datum === plusDagar(forsta, 1)) return "nästa gång imorgon";
  return `nästa gång ${VECKODAGAR[veckodagFor(datum) - 1]} ${formateraTidslinjedatum(datum)}`;
}

/**
 * Skärm 11, lätt version: en agenda för de kommande fyra veckorna, dag för dag,
 * med åtgärder som har ett "När?"-datum och sysslornas tillfällen. Under den
 * alla sysslor med hur ofta och när de görs nästa gång — så att sysslor med
 * långa intervall (halvår, år) syns även när de ligger utanför agendan. Ingen
 * månadsvy, inga notiser, ingen synk (BUILD_PLAN: utanför planen).
 */
export default function KalenderPage() {
  const { atgarder, rum, sysslor } = useRumData();
  const forsta = idag();
  const sista = plusDagar(forsta, DAGAR_FRAMAT - 1);

  const dagar = new Map<string, Dag>();
  const dagFor = (datum: string) => {
    if (!dagar.has(datum)) dagar.set(datum, { datum, atgarder: [], sysslor: [] });
    return dagar.get(datum)!;
  };
  for (const a of atgarder) {
    if (a.narDatum && a.tillstand !== "klar" && a.narDatum >= forsta && a.narDatum <= sista) {
      dagFor(a.narDatum).atgarder.push(a);
    }
  }
  for (const s of sysslor) {
    for (const datum of tillfallen(s, forsta, sista)) dagFor(datum).sysslor.push(s);
  }
  const agenda = [...dagar.values()].sort((a, b) => (a.datum < b.datum ? -1 : 1));

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-28">
      <h1 className="mb-4 font-fraunces text-[25px] leading-tight text-mork">Kalender</h1>

      {agenda.length === 0 && (
        <p className="text-sm leading-relaxed text-text-svag">Inget inplanerat de kommande fyra veckorna.</p>
      )}

      {agenda.map((dag) => (
        <section key={dag.datum} className="mb-5">
          <h2 className="mb-2 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
            {dagrubrik(dag.datum, forsta)}
          </h2>
          {dag.sysslor.map((s) => (
            <SysslaRad key={s.id} syssla={s} datum={dag.datum} />
          ))}
          {dag.atgarder.map((a) => (
            <Link key={a.id} href={`/plan/${a.id}`} className="mb-2 block">
              <Fack>
                <span className="flex-1">
                  <span className="block text-sm font-medium text-mork">{a.rubrik}</span>
                  <span className="block text-xs text-text-svag">
                    {rum.find((r) => r.id === a.rumId)?.namn} · {a.prioritet}
                  </span>
                </span>
                <Tid tid={a.tidsuppskattning} className="text-xs text-text-svag" />
              </Fack>
            </Link>
          ))}
        </section>
      ))}

      {sysslor.length > 0 && (
        <section className="mt-3">
          <h2 className="mb-2 font-fraunces text-[19px] text-mork">Alla sysslor</h2>
          <ul>
            {sysslor
              .map((s) => ({ syssla: s, nasta: nastaTillfalle(s, forsta) }))
              .sort((a, b) => (a.nasta ?? "9999").localeCompare(b.nasta ?? "9999"))
              .map(({ syssla, nasta }) => {
                const vem = syssla.personId ? getPerson(syssla.personId)?.namn : undefined;
                return (
                  <li key={syssla.id} className="border-b border-ram-ljus py-2.5 last:border-b-0">
                    <span className="block text-sm font-medium text-mork">{syssla.titel}</span>
                    <span className="block text-xs text-text-svag">
                      {UPPREPNING_TEXT[syssla.upprepning].charAt(0).toUpperCase() +
                        UPPREPNING_TEXT[syssla.upprepning].slice(1)}{" "}
                      · {nastaText(nasta, forsta)} · {vem ?? "Ingen särskild"}
                    </span>
                  </li>
                );
              })}
          </ul>
        </section>
      )}

      <Link
        href="/kalender/ny"
        aria-label="Ny syssla"
        className="fixed bottom-24 right-[max(1.25rem,calc((100vw-390px)/2+1.25rem))] z-10 flex h-14 w-14 items-center justify-center rounded-pill bg-gron text-2xl text-bakgrund shadow-[0_8px_20px_rgba(0,0,0,.25)]"
      >
        +
      </Link>
    </main>
  );
}
