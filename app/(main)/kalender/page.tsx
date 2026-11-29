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

/**
 * "Nästa gång: idag", "Nästa gång: imorgon", annars "Nästa gång: lördag 15
 * november" — med årtalet när det är nästa år (årliga sysslor, QA-R10-10).
 */
function nastaText(datum: string | null, forsta: string): string {
  if (!datum) return "Ingen nästa gång planerad";
  if (datum === forsta) return "Nästa gång: idag";
  if (datum === plusDagar(forsta, 1)) return "Nästa gång: imorgon";
  const ar = datum.slice(0, 4) !== forsta.slice(0, 4) ? ` ${datum.slice(0, 4)}` : "";
  return `Nästa gång: ${VECKODAGAR[veckodagFor(datum) - 1]} ${formateraTidslinjedatum(datum)}${ar}`;
}

/** En dag i agendan: sysslornas tillfällen först, sedan åtgärderna med datum. */
function DagSektion({ dag, forsta, rumNamn }: { dag: Dag; forsta: string; rumNamn: (rumId: string) => string | undefined }) {
  return (
    <section className="mb-5">
      <h3 className="mb-2 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
        {dagrubrik(dag.datum, forsta)}
      </h3>
      {dag.sysslor.map((s) => (
        <SysslaRad key={s.id} syssla={s} datum={dag.datum} />
      ))}
      {dag.atgarder.map((a) => (
        <Link key={a.id} href={`/plan/${a.id}`} className="mb-2 block">
          <Fack>
            <span className="flex-1">
              <span className="block text-sm font-medium text-mork">{a.rubrik}</span>
              <span className="block text-xs text-text-svag">
                {rumNamn(a.rumId)} · {a.prioritet}
              </span>
            </span>
            <Tid tid={a.tidsuppskattning} className="text-xs text-text-svag" />
          </Fack>
        </Link>
      ))}
    </section>
  );
}

/**
 * Skärm 11, lätt version. Överst "Den här veckan": det som ska göras från idag
 * till och med söndag. Under den agendan för resten av de fyra veckorna, dag
 * för dag, med åtgärder som har ett "När?"-datum och sysslornas tillfällen —
 * varje dag står bara på ett ställe. Under den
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
  // Veckan slutar på söndag (veckodag 7).
  const sondag = plusDagar(forsta, 7 - veckodagFor(forsta));
  const veckan = agenda.filter((d) => d.datum <= sondag);
  const senare = agenda.filter((d) => d.datum > sondag);
  const rumNamn = (rumId: string) => rum.find((r) => r.id === rumId)?.namn;
  const intePlanerade = atgarder.filter((a) => a.tillstand !== "klar" && !a.narDatum).length;

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-28">
      <h1 className="mb-1 font-fraunces text-[25px] leading-tight text-mork">Kalender</h1>
      <p className="mb-5 text-[13px] leading-normal text-text-svag">
        Här ser du vad som ska göras och när. Återkommande sysslor kommer tillbaka av sig själva.
      </p>

      <section aria-labelledby="den-har-veckan" className="mb-3">
        <h2 id="den-har-veckan" className="mb-3 font-fraunces text-[19px] text-mork">
          Den här veckan
        </h2>
        {veckan.length === 0 ? (
          <div className="mb-5">
            <p className="text-sm leading-relaxed text-text-svag">Inget planerat den här veckan</p>
            <Link href="/plan?flik=atgarder" className="inline-flex min-h-[44px] items-center text-[13px] font-medium text-terra">
              Planera in en åtgärd →
            </Link>
          </div>
        ) : (
          veckan.map((dag) => <DagSektion key={dag.datum} dag={dag} forsta={forsta} rumNamn={rumNamn} />)
        )}
      </section>

      {senare.length > 0 && (
        <section aria-labelledby="senare" className="mb-3">
          <h2 id="senare" className="mb-3 font-fraunces text-[19px] text-mork">
            Senare
          </h2>
          {senare.map((dag) => (
            <DagSektion key={dag.datum} dag={dag} forsta={forsta} rumNamn={rumNamn} />
          ))}
        </section>
      )}

      {intePlanerade > 0 && (
        <div className="mb-5">
          <p className="text-sm leading-relaxed text-text">
            {intePlanerade} {intePlanerade === 1 ? "åtgärd är inte planerad" : "åtgärder är inte planerade"} än
          </p>
          <Link
            href="/plan?flik=atgarder&visa=manad#inte-planerat"
            className="inline-flex min-h-[44px] items-center text-[13px] font-medium text-terra"
          >
            Planera in →
          </Link>
        </div>
      )}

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
                    <span className="block text-[13px] text-text">{nastaText(nasta, forsta)}</span>
                    <span className="block text-xs text-text-svag">
                      {UPPREPNING_TEXT[syssla.upprepning].charAt(0).toUpperCase() +
                        UPPREPNING_TEXT[syssla.upprepning].slice(1)}{" "}
                      · {vem ?? "Ingen särskild"}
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
