"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Papper } from "@/components/ui/Papper";
import { Fack } from "@/components/ui/Fack";
import { Rost } from "@/components/ui/Rost";
import { Beslut } from "@/components/ui/Beslut";
import { Avatar } from "@/components/ui/Avatar";
import { TidslinjeDialog } from "@/components/tidslinje/TidslinjeDialog";
import { SysslaRad } from "@/components/kalender/SysslaRad";
import { idag, tillfallen } from "@/lib/kalender";
import { getPerson, getAktuellPerson, formateraDagOchManad } from "@/lib/data";
import { useRumData } from "@/lib/RumDataContext";
import { arOnboardingKlar } from "@/lib/onboarding";
import type { Atgard, Prioritet } from "@/lib/types";

const PRIORITETSVIKT: Record<Prioritet, number> = { "Gör snart": 0, "Kan vänta": 1 };

/** Kortets överrad: vem som lade till åtgärden — samma avsändare som i Plan. */
function avsandare(atgard: Atgard) {
  if (atgard.avsandare.typ === "app") {
    return { text: "Husplanen föreslår", initial: "H", farg: "#2C2416" };
  }
  const person = getPerson(atgard.avsandare.personId);
  return {
    text: `${person?.namn ?? "Någon"} la till`,
    initial: person?.initial ?? "?",
    farg: person?.avatarfarg ?? "#7A5E4C",
  };
}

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
 * Skärm 16 — det som är tilldelat dig. Appen har ingen inloggning än; "du"
 * är den som gick igenom onboardingen (lib/data.ts, getAktuellPerson). Det finns ingen planerarroll: alla i hushållet kan bekräfta
 * och ändra i Plan, och tilldelning visar bara vem som gör vad.
 */
function Hem() {
  const { atgarder, rum: allaRum, sysslor, markeraAtgardKlar, avtilldelaPerson } = useRumData();
  // QA-13: rummen slås upp i RumDataContext, så nya och omdöpta rum visas som de heter nu.
  const rumFor = (rumId: string) => allaRum.find((r) => r.id === rumId);
  const viewer = getAktuellPerson();
  const [tidslinjeDialogFor, setTidslinjeDialogFor] = useState<Atgard | null>(null);

  const viktigastForst = (a: Atgard, b: Atgard) =>
    PRIORITETSVIKT[a.prioritet] - PRIORITETSVIKT[b.prioritet] ||
    (a.skapadDatum < b.skapadDatum ? -1 : 1);
  const mina = atgarder
    .filter((a) => a.tilldeladePersonIds.includes(viewer.id) && a.tillstand !== "klar")
    .sort(viktigastForst);
  // När inget är tilldelat dig: hushållets tre viktigaste öppna, föreslagna eller bekräftade.
  const hushalletsViktigaste = atgarder
    .filter((a) => a.tillstand !== "klar")
    .sort(viktigastForst)
    .slice(0, 3);
  const [forsta, ...resten] = mina;
  // Dagens tillfällen av de återkommande sysslorna, samma som Kalenders "Idag".
  const idagDatum = idag();
  const sysslorIdag = sysslor.filter((s) => tillfallen(s, idagDatum, idagDatum).length > 0);
  const forstaRum = forsta ? rumFor(forsta.rumId) : undefined;
  const forstaAvsandare = forsta ? avsandare(forsta) : undefined;

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      {forsta && (
        <Rost className="mb-5 flex gap-3">
          <Avatar initial={viewer.initial} farg={viewer.avatarfarg} storlek={26} />
          <div className="flex-1">
            <p className="text-[13.5px] leading-normal text-bakgrund">
              <strong>{forsta.rubrik}</strong> är din.
            </p>
            <p className="mt-0.5 text-xs text-streckad">
              {forstaRum?.namn} ·{" "}
              {forsta.prioritet === "Kan vänta" ? "ingen brådska den här veckan" : "bra att ta snart"}
            </p>
          </div>
        </Rost>
      )}

      <div className="mb-1 flex items-center justify-between">
        <span className="font-fraunces text-[15px] text-mork">Husplanen</span>
        {/* QA-09: avataren leder till Hushåll; 44px tryckyta runt 36px-cirkeln. */}
        <Link href="/hushall" aria-label="Hushåll" className="-m-1 flex h-11 w-11 items-center justify-center rounded-pill">
          <Avatar initial={viewer.initial} farg={viewer.avatarfarg} storlek={36} />
        </Link>
      </div>
      <div className="mb-5 text-xs font-medium text-terra">{formateraDagOchManad(new Date())}</div>

      {forsta ? (
        <>
          <div className="mb-2 text-[10px] font-medium uppercase tracking-[1.5px] text-text-svag">
            Ditt just nu
          </div>
          <h1 className="mb-2 font-fraunces text-[25px] leading-tight text-mork">
            {mina.length === 1 ? "En sak ligger" : `${mina.length} saker ligger`}
            <br />
            på dig, {viewer.namn}.
          </h1>
          <p className="mb-5 text-sm leading-relaxed text-text-svag">
            {mina.some((a) => a.prioritet === "Gör snart")
              ? "Inget är akut, men ta det som brådskar först."
              : "Ingen av dem är akut. Ta dem när du har en förmiddag."}
          </p>

          <Papper className="mb-2">
            <div className="mb-2 flex items-center gap-2">
              <Avatar initial={forstaAvsandare!.initial} farg={forstaAvsandare!.farg} storlek={22} />
              <span className="text-[11px] font-medium uppercase tracking-[1px] text-text-svag">
                {forstaAvsandare!.text}
              </span>
            </div>
            <div className="mb-1.5 font-fraunces text-lg text-mork">{forsta.rubrik}</div>
            <p className="mb-3 text-[13px] leading-normal text-text">
              {forsta.tidsuppskattning} · {forsta.motivering}
            </p>
            <div className="flex gap-2">
              <Beslut
                variant="primar"
                className="flex-1"
                onClick={() => {
                  markeraAtgardKlar(forsta.id);
                  setTidslinjeDialogFor(forsta);
                }}
              >
                Markera klar
              </Beslut>
              <Beslut variant="sekundar" onClick={() => avtilldelaPerson(forsta.id, viewer.id)}>
                Inte jag
              </Beslut>
            </div>
          </Papper>

          {resten.map((atgard) => {
            const rum = rumFor(atgard.rumId);
            const gemensam = atgard.tilldeladePersonIds.length >= 2;
            return (
              <Link key={atgard.id} href={`/plan/${atgard.id}`} className="mb-2 block">
                <Fack>
                  <span className="flex-1">
                    <span className="block text-sm font-medium text-mork">{atgard.rubrik}</span>
                    <span className="block text-xs text-text-svag">
                      {rum?.namn} · {gemensam ? "ni gör den tillsammans" : "hos dig"}
                    </span>
                  </span>
                  <span className="text-xs text-text-svag">{atgard.tidsuppskattning}</span>
                </Fack>
              </Link>
            );
          })}

          <div className="mt-2 flex items-start gap-2.5 rounded-beslut border-[1.5px] border-dashed border-streckad p-[14px]">
            <p className="text-[12.5px] leading-normal text-text">
              Allt du lägger till hamnar i <strong className="text-mork">Plan</strong>. Där kan ni båda ändra
              och välja vem som gör vad.
            </p>
          </div>
        </>
      ) : hushalletsViktigaste.length > 0 ? (
        <>
          {/* Inget är tilldelat dig: hushållets tre viktigaste, utan förklarande text. */}
          <h1 className="mb-2 text-[10px] font-medium uppercase tracking-[1.5px] text-text-svag">
            Viktigast just nu
          </h1>
          {hushalletsViktigaste.map((atgard) => {
            const innehall = (
              <>
                <span className="flex-1">
                  <span className="block text-sm font-medium text-mork">{atgard.rubrik}</span>
                  <span className="block text-xs text-text-svag">
                    {rumFor(atgard.rumId)?.namn} · {atgard.prioritet}
                  </span>
                </span>
                <span className="text-xs text-text-svag">{atgard.tidsuppskattning}</span>
              </>
            );
            if (atgard.tillstand !== "foreslagen") {
              return (
                <Link key={atgard.id} href={`/plan/${atgard.id}`} className="mb-2 block">
                  <Fack>{innehall}</Fack>
                </Link>
              );
            }
            // Samma förslagsmarkering som Plans kompakta förslagsrad: streckad ram och avsändaren.
            const fran = avsandare(atgard);
            return (
              <Link
                key={atgard.id}
                href={`/plan/${atgard.id}`}
                className="mb-2 flex items-center gap-3 rounded-papper border-[1.5px] border-dashed border-streckad bg-[rgba(253,250,246,.4)] px-4 py-[14px]"
              >
                <span className="sr-only">Förslag:</span>
                <Avatar initial={fran.initial} farg={fran.farg} />
                {innehall}
              </Link>
            );
          })}
          <Link
            href="/plan"
            className="flex min-h-[44px] items-center self-start text-[13px] font-medium text-terra"
          >
            Hela planen →
          </Link>
        </>
      ) : (
        <>
          <h1 className="mb-2 font-fraunces text-[25px] leading-tight text-mork">
            Inget ligger på dig just nu, {viewer.namn}.
          </h1>
          <p className="text-sm leading-relaxed text-text-svag">
            Inget här än. Lägg till något så hamnar det i Plan.
          </p>
        </>
      )}

      {sysslorIdag.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-2 text-[10px] font-medium uppercase tracking-[1.5px] text-text-svag">
            Sysslor idag
          </h2>
          {sysslorIdag.map((s) => (
            <SysslaRad key={s.id} syssla={s} datum={idagDatum} />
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
