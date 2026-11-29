"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Papper } from "@/components/ui/Papper";
import { Avatar } from "@/components/ui/Avatar";
import { AndraForslagDialog } from "@/components/plan/AndraForslagDialog";
import { LaggTill } from "@/components/plan/LaggTill";
import { PrioritetPunkt } from "@/components/ui/Prioritet";
import { Tid } from "@/components/ui/Tid";
import { PlaneraIn } from "@/components/plan/PlaneraIn";
import { getPerson, manadsrubrik, uppraknaNamn } from "@/lib/data";
import { idag } from "@/lib/kalender";
import { useRumData } from "@/lib/RumDataContext";
import { PRIORITETER, PRIORITETSVIKT } from "@/lib/prioritet";
import { formateraKostnad, formateraTotal, summeraKostnader } from "@/lib/kostnad";
import type { Atgard, Rum } from "@/lib/types";

/**
 * En åtgärd i Plan. Raden leder till uppgiftsdetaljen; "Ändra" bredvid öppnar
 * samma dialog som detaljvyn (rum, prioritet, När?) — det som sorterats in
 * direkt ska gå att rätta utan att öppna åtgärden. "Planera in" under sätter
 * datumet direkt.
 */
function AtgardRad({ atgard, rum }: { atgard: Atgard; rum?: Rum }) {
  const [visaAndra, setVisaAndra] = useState(false);
  const tilldelad = atgard.tilldeladePersonIds
    .map((id) => getPerson(id)?.namn)
    .filter((namn): namn is string => Boolean(namn));

  return (
    <Papper className="mb-2 border-none py-0 pr-1">
      <div className="flex items-center gap-1">
        <Link href={`/plan/${atgard.id}`} className="flex flex-1 items-start gap-3 pt-[14px] pb-1">
          <PrioritetPunkt prioritet={atgard.prioritet} className="mt-1.5" />
          <span className="flex-1">
            <span className="mb-0.5 block text-sm font-medium text-mork">{atgard.rubrik}</span>
            <span className="flex items-center justify-between gap-2">
              <span className="text-xs text-text-svag">
                {rum?.namn} · <Tid tid={atgard.tidsuppskattning} className="align-bottom" />
                {atgard.uppskattadKostnad && ` · ${formateraKostnad(atgard.uppskattadKostnad)}`}
              </span>
              {atgard.tilldeladePersonIds[0] && (
                <Avatar
                  initial={getPerson(atgard.tilldeladePersonIds[0])?.initial ?? "?"}
                  farg={getPerson(atgard.tilldeladePersonIds[0])?.avatarfarg ?? "#7A5E4C"}
                />
              )}
            </span>
          </span>
          <span className="sr-only">{uppraknaNamn(tilldelad)}</span>
        </Link>
        <button
          type="button"
          onClick={() => setVisaAndra(true)}
          aria-label={`Ändra ${atgard.rubrik}`}
          className="min-h-[44px] min-w-[44px] shrink-0 px-3 text-[13px] font-medium text-terra"
        >
          Ändra
        </button>
      </div>
      {/* Under texten, i linje med rubriken (punkten 9 px + mellanrum 12 px). */}
      <PlaneraIn atgard={atgard} className="mb-1 ml-[21px]" />
      <AndraForslagDialog
        key={visaAndra ? `${atgard.id}-oppen` : `${atgard.id}-stangd`}
        atgard={atgard}
        open={visaAndra}
        onClose={() => setVisaAndra(false)}
      />
    </Papper>
  );
}

type Gruppering = "prio" | "manad";

/** En grupp i listan: rubrik (h2) och raderna under. */
type Grupp = { nyckel: string; rubrik: string; detalj?: string; atgarder: Atgard[] };

/** "4 åtgärder · ca 25 000–95 000 kr" — till månadsgruppernas rubriker. */
function gruppdetalj(atgarder: Atgard[]): string {
  const antal = `${atgarder.length} ${atgarder.length === 1 ? "åtgärd" : "åtgärder"}`;
  const summa = summeraKostnader(atgarder.map((a) => a.uppskattadKostnad));
  return summa ? `${antal} · ${formateraKostnad(summa)}` : antal;
}

/** Per månad: efter "När?"-datum, tidigast först; utan datum sist under "Inte planerat". */
function perManad(atgarder: Atgard[]): Grupp[] {
  const iAr = idag().slice(0, 4);
  const manader = new Map<string, Atgard[]>();
  const utanDatum: Atgard[] = [];
  const iOrdning = [...atgarder].sort(
    (a, b) =>
      (a.narDatum ?? "").localeCompare(b.narDatum ?? "") || PRIORITETSVIKT[a.prioritet] - PRIORITETSVIKT[b.prioritet],
  );
  for (const a of iOrdning) {
    if (!a.narDatum) {
      utanDatum.push(a);
      continue;
    }
    const manad = a.narDatum.slice(0, 7);
    manader.set(manad, [...(manader.get(manad) ?? []), a]);
  }
  const grupper: Grupp[] = [...manader.entries()].map(([manad, lista]) => ({
    nyckel: manad,
    rubrik: manadsrubrik(manad, iAr),
    detalj: gruppdetalj(lista),
    atgarder: lista,
  }));
  if (utanDatum.length > 0) {
    grupper.push({ nyckel: "inte-planerat", rubrik: "Inte planerat", detalj: gruppdetalj(utanDatum), atgarder: utanDatum });
  }
  return grupper;
}

/**
 * Per prio eller per månad. Valet står i adressen (&visa=manad), så att det
 * finns kvar när man går tillbaka från en åtgärd — samma sätt som fliken.
 */
function Grupperingsval({ varde }: { varde: Gruppering }) {
  const valj = (ny: Gruppering) =>
    window.history.replaceState(null, "", ny === "manad" ? "/plan?flik=atgarder&visa=manad" : "/plan?flik=atgarder");
  const knapp = (ny: Gruppering, text: string) => (
    <button
      type="button"
      aria-pressed={varde === ny}
      onClick={() => valj(ny)}
      className={`min-h-[44px] flex-1 rounded-pill px-4 text-[13px] ${
        varde === ny ? "bg-gron font-medium text-bakgrund" : "text-text"
      }`}
    >
      {text}
    </button>
  );
  return (
    <div role="group" aria-label="Visa åtgärderna" className="mb-5 flex gap-1 rounded-pill border-[1.5px] border-kontroll bg-papper p-1">
      {knapp("prio", "Per prio")}
      {knapp("manad", "Per månad")}
    </div>
  );
}

export function AtgarderFlik() {
  const gruppering: Gruppering = useSearchParams().get("visa") === "manad" ? "manad" : "prio";
  // Kalenderns "Planera in →" länkar till #inte-planerat. Listan finns först när datan är
  // läst, efter Next:s egen ankarscroll, så rubriken scrollas fram här.
  useEffect(() => {
    if (window.location.hash === "#inte-planerat") {
      document.getElementById("inte-planerat")?.scrollIntoView({ block: "start" });
    }
  }, []);
  const { atgarder: allaAtgarder, rum } = useRumData();

  const rumForId = (rumId: string) => rum.find((r) => r.id === rumId);
  const atgarder = allaAtgarder.filter((a) => a.tillstand !== "klar");
  const total = summeraKostnader(atgarder.map((a) => a.uppskattadKostnad));
  const utanUppskattning = atgarder.filter((a) => !a.uppskattadKostnad).length;

  if (atgarder.length === 0) {
    return (
      <div className="flex flex-1 flex-col justify-center gap-5 pb-10">
        <div className="flex gap-2">
          <span className="h-10 w-10 rounded-beslut border-[1.5px] border-dashed border-streckad" />
          <span className="h-10 w-10 rounded-beslut border-[1.5px] border-dashed border-streckad" />
          <span className="h-10 w-10 rounded-beslut border-[1.5px] border-dashed border-streckad" />
        </div>
        <h2 className="font-fraunces text-2xl leading-[1.25] text-mork">
          Planen är tom.
        </h2>
        <div className="flex flex-col gap-2">
          <LaggTill className="flex min-h-[52px] items-center justify-center rounded-beslut bg-gron text-[15px] font-medium text-bakgrund">
            Lägg till →
          </LaggTill>
          {/* // DOLD till efter användartest — förslag utifrån hustyp finns inte än (QA-12).
          <button className="min-h-[48px] rounded-beslut border-[1.5px] border-streckad text-sm text-text">
            Se vad som är vanligt i din villa
          </button>
          */}
        </div>
      </div>
    );
  }

  const grupper: Grupp[] =
    gruppering === "manad"
      ? perManad(atgarder)
      : PRIORITETER.map((prioritet) => ({
          nyckel: prioritet,
          rubrik: prioritet,
          atgarder: atgarder.filter((a) => a.prioritet === prioritet),
        })).filter((g) => g.atgarder.length > 0);

  return (
    <div className="flex flex-1 flex-col">
      <Grupperingsval varde={gruppering} />
      <h2 className="mb-1 font-fraunces text-2xl text-mork">Alla åtgärder</h2>
      <p className={`text-[13px] text-text-svag ${total ? "mb-1" : "mb-5"}`}>{atgarder.length} att göra</p>
      {total && (
        <p className="mb-5 text-[13px] text-text">
          Uppskattat totalt: <span className="font-medium text-mork">{formateraTotal(total)}</span>
          {utanUppskattning > 0 && (
            <span className="text-text-svag"> · {utanUppskattning} utan uppskattning</span>
          )}
        </p>
      )}

      {grupper.map((grupp) => (
        <div key={grupp.nyckel} className={grupp.detalj ? "mb-3" : undefined}>
          {/* QA-R11-03: en riktig rubrik, så att skärmläsare hör prioriteten eller månaden och kan hoppa mellan grupperna. */}
          {grupp.detalj ? (
            <h2 id={grupp.nyckel === "inte-planerat" ? "inte-planerat" : undefined} className="mb-2 scroll-mt-4 text-[13px] text-text-svag">
              <span className="font-medium text-mork">{grupp.rubrik}</span> · {grupp.detalj}
            </h2>
          ) : (
            <h2 className="mb-2 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">{grupp.rubrik}</h2>
          )}
          {grupp.atgarder.map((atgard) => (
            <AtgardRad key={atgard.id} atgard={atgard} rum={rumForId(atgard.rumId)} />
          ))}
        </div>
      ))}
    </div>
  );
}
