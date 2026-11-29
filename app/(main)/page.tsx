"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { PrioritetPunkt } from "@/components/ui/Prioritet";
import { Tid } from "@/components/ui/Tid";
import { TidslinjeDialog } from "@/components/tidslinje/TidslinjeDialog";
import { SysslaRad } from "@/components/kalender/SysslaRad";
import { LaggTill } from "@/components/plan/LaggTill";
import { idag, tillfallen } from "@/lib/kalender";
import { getAktuellPerson, formateraDagOchManad } from "@/lib/data";
import { useRumData } from "@/lib/RumDataContext";
import { arOnboardingKlar } from "@/lib/onboarding";
import { PRIORITETSVIKT } from "@/lib/prioritet";
import { formateraTotal, summeraKostnader } from "@/lib/kostnad";
import type { Atgard, Prioritet } from "@/lib/types";

/** Det framlyfta kortet i prioritetens färg: bakgrund och knapptext (text papper på kortet, ≥ 5,5:1). */
const KORTFARG: Record<Prioritet, { yta: string; knapptext: string }> = {
  "Prio 1": { yta: "bg-snart-kort", knapptext: "text-snart-kort" },
  "Prio 2": { yta: "bg-planera-kort", knapptext: "text-planera-kort" },
  "Prio 3": { yta: "bg-gron", knapptext: "text-gron" },
};

/** Värdet ändras bara av onboardingen och /aterstall, aldrig medan Hem visas. */
const prenumereraInte = () => () => {};

export default function Home() {
  const router = useRouter();
  // Första besöket går till onboardingen (localStorage). På servern är svaret okänt
  // (null), och tills det är känt och sant visas ingenting, så att Hem inte blinkar
  // till före omdirigeringen.
  const klar = useSyncExternalStore(prenumereraInte, arOnboardingKlar, () => null);
  useEffect(() => {
    if (klar === false) router.replace("/onboarding");
  }, [klar, router]);

  if (!klar) return <main className="flex flex-1 flex-col" />;
  return <Hem />;
}

/**
 * Skärm 16, variant C. Det som är tilldelat dig, annars hushållets viktigaste:
 * den viktigaste som ett framlyft kort i prioritetens färg, de två nästa som
 * rader. Appen har ingen inloggning än; "du" är den som gick igenom onboardingen
 * (lib/data.ts, getAktuellPerson). Det finns ingen planerarroll: alla i
 * hushållet kan ändra i Plan, och tilldelning visar bara vem som gör vad.
 */
function Hem() {
  const { atgarder, rum: allaRum, sysslor, markeraAtgardKlar } = useRumData();
  // QA-13: rummen slås upp i RumDataContext, så nya och omdöpta rum visas som de heter nu.
  const rumFor = (rumId: string) => allaRum.find((r) => r.id === rumId);
  const viewer = getAktuellPerson();
  const [tidslinjeDialogFor, setTidslinjeDialogFor] = useState<Atgard | null>(null);

  const viktigastForst = (a: Atgard, b: Atgard) =>
    PRIORITETSVIKT[a.prioritet] - PRIORITETSVIKT[b.prioritet] ||
    (a.skapadDatum < b.skapadDatum ? -1 : 1);
  const oppna = atgarder.filter((a) => a.tillstand !== "klar").sort(viktigastForst);
  const mina = oppna.filter((a) => a.tilldeladePersonIds.includes(viewer.id));
  const [forsta, ...nasta] = mina.length > 0 ? mina : oppna;
  // Sammanfattning för hela hushållet: alla öppna och vad de ungefär kostar.
  const idagDatum = idag();
  const total = summeraKostnader(oppna.map((a) => a.uppskattadKostnad));
  // Dagens tillfällen av de återkommande sysslorna, samma som Kalenders "Idag".
  const sysslorIdag = sysslor.filter((s) => tillfallen(s, idagDatum, idagDatum).length > 0);
  const kortfarg = forsta ? KORTFARG[forsta.prioritet] : undefined;

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-xs font-medium text-terra">{formateraDagOchManad(new Date())}</span>
        {/* QA-09: avataren leder till Hushåll; 44px tryckyta runt 36px-cirkeln. */}
        <Link href="/hushall" aria-label="Hushåll" className="-m-1 flex h-11 w-11 items-center justify-center rounded-pill">
          <Avatar initial={viewer.initial} farg={viewer.avatarfarg} storlek={36} />
        </Link>
      </div>
      <h1 className="mb-1 font-fraunces text-[28px] leading-tight text-mork">Hej {viewer.namn}</h1>
      <p className="mb-5 text-[13px] text-text-svag">
        {oppna.length} {oppna.length === 1 ? "åtgärd" : "åtgärder"}
        {total && total.max > 0 && ` · ${total.min === total.max ? "" : "ca "}${formateraTotal(total)} uppskattat`}
      </p>

      {forsta ? (
        <>
          <section
            aria-label="Viktigast just nu"
            className={`mb-3 rounded-papper p-5 text-papper ${kortfarg?.yta}`}
          >
            <div className="mb-1.5 text-[11px] font-medium uppercase tracking-[1.5px]">
              {forsta.prioritet} · <Tid tid={forsta.tidsuppskattning} className="align-bottom" />
            </div>
            <h2 className="mb-1.5 font-fraunces text-[21px] leading-snug">
              <Link href={`/plan/${forsta.id}`} className="underline-offset-4 hover:underline">
                {forsta.rubrik}
              </Link>
            </h2>
            <p className="mb-4 text-[13.5px] leading-normal">{forsta.motivering}</p>
            <button
              type="button"
              onClick={() => {
                markeraAtgardKlar(forsta.id);
                setTidslinjeDialogFor(forsta);
              }}
              className={`min-h-[44px] w-full rounded-beslut bg-papper px-4 text-sm font-medium outline-offset-2 outline-papper focus-visible:outline-[3px] ${kortfarg?.knapptext}`}
            >
              Markera klar
            </button>
          </section>

          {nasta.slice(0, 2).map((atgard) => (
            <Link
              key={atgard.id}
              href={`/plan/${atgard.id}`}
              className="flex min-h-[56px] items-center gap-3 border-b border-ram-ljus py-2.5"
            >
              <PrioritetPunkt prioritet={atgard.prioritet} />
              <span className="flex-1">
                <span className="block text-sm font-medium text-mork">{atgard.rubrik}</span>
                <span className="block text-xs text-text-svag">
                  {rumFor(atgard.rumId)?.namn} · {atgard.prioritet}
                </span>
              </span>
              <Tid tid={atgard.tidsuppskattning} className="text-xs text-text-svag" />
            </Link>
          ))}
          <Link
            href="/plan?flik=atgarder"
            className="mt-1 flex min-h-[44px] items-center self-start text-[13px] font-medium text-terra"
          >
            Hela planen →
          </Link>
        </>
      ) : (
        <>
          <h2 className="mb-1 font-fraunces text-[21px] leading-tight text-mork">Planen är tom.</h2>
          <LaggTill className="flex min-h-[44px] items-center self-start text-[13px] font-medium text-terra">
            Lägg till →
          </LaggTill>
        </>
      )}

      {sysslorIdag.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-1 text-[10px] font-medium uppercase tracking-[1.5px] text-text-svag">
            Sysslor idag
          </h2>
          {sysslorIdag.map((s) => (
            <SysslaRad key={s.id} syssla={s} datum={idagDatum} utanRam />
          ))}
        </section>
      )}

      {tidslinjeDialogFor && (
        <TidslinjeDialog
          atgard={tidslinjeDialogFor}
          open
          onClose={() => setTidslinjeDialogFor(null)}
        />
      )}
    </main>
  );
}
