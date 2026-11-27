"use client";

import { useState } from "react";
import Link from "next/link";
import { Papper } from "@/components/ui/Papper";
import { Avatar } from "@/components/ui/Avatar";
import { AndraForslagDialog } from "@/components/plan/AndraForslagDialog";
import { LaggTill } from "@/components/plan/LaggTill";
import { PrioritetPunkt } from "@/components/ui/Prioritet";
import { Tid } from "@/components/ui/Tid";
import { getPerson, uppraknaNamn } from "@/lib/data";
import { useRumData } from "@/lib/RumDataContext";
import { PRIORITETER } from "@/lib/prioritet";
import { formateraKostnad, formateraTotal, summeraKostnader } from "@/lib/kostnad";
import type { Atgard, Rum } from "@/lib/types";

/**
 * En åtgärd i Plan. Raden leder till uppgiftsdetaljen; "Ändra" bredvid öppnar
 * samma dialog som detaljvyn (rum, prioritet, När?) — det som sorterats in
 * direkt ska gå att rätta utan att öppna åtgärden.
 */
function AtgardRad({ atgard, rum }: { atgard: Atgard; rum?: Rum }) {
  const [visaAndra, setVisaAndra] = useState(false);
  const tilldelad = atgard.tilldeladePersonIds
    .map((id) => getPerson(id)?.namn)
    .filter((namn): namn is string => Boolean(namn));

  return (
    <Papper className="mb-2 flex items-center gap-1 border-none py-0 pr-1">
      <Link href={`/plan/${atgard.id}`} className="flex flex-1 items-start gap-3 py-[14px]">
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
      <AndraForslagDialog
        key={visaAndra ? `${atgard.id}-oppen` : `${atgard.id}-stangd`}
        atgard={atgard}
        open={visaAndra}
        onClose={() => setVisaAndra(false)}
      />
    </Papper>
  );
}

export function AtgarderFlik() {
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

  return (
    <div className="flex flex-1 flex-col">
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

      {PRIORITETER.map((prioritet) => {
        const grupp = atgarder.filter((a) => a.prioritet === prioritet);
        if (grupp.length === 0) return null;
        return (
          <div key={prioritet}>
            {/* QA-R11-03: en riktig rubrik, så att skärmläsare hör prioriteten och kan hoppa mellan grupperna. */}
            <h2 className="mb-2 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
              {prioritet}
            </h2>
            {grupp.map((atgard) => (
              <AtgardRad key={atgard.id} atgard={atgard} rum={rumForId(atgard.rumId)} />
            ))}
          </div>
        );
      })}
    </div>
  );
}
