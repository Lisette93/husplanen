"use client";

import { useState } from "react";
import Link from "next/link";
import { Papper } from "@/components/ui/Papper";
import { Fack } from "@/components/ui/Fack";
import { Rost } from "@/components/ui/Rost";
import { Beslut } from "@/components/ui/Beslut";
import { Avatar } from "@/components/ui/Avatar";
import { TidslinjeDialog } from "@/components/tidslinje/TidslinjeDialog";
import { getPersoner, getAktuellPerson, getRumById, formateraDagOchManad } from "@/lib/data";
import { useRumData } from "@/lib/RumDataContext";
import type { Atgard, Prioritet } from "@/lib/types";

const PRIORITETSVIKT: Record<Prioritet, number> = { "Gör snart": 0, "Kan vänta": 1 };

/**
 * Skärm 16 — Karls vy. Appen har ingen inloggning än (lib/data.ts,
 * getAktuellPerson), så Hem-fliken visar tills vidare alltid
 * icke-planerarens perspektiv — Plan-fliken bär planerarens kö (skärm 1),
 * vilket tillsammans täcker "se båda perspektiven" i steg 8.
 */
export default function Home() {
  const { atgarder, markeraAtgardKlar, avtilldelaPerson } = useRumData();
  const viewer = getAktuellPerson();
  const planerare = getPersoner().find((person) => person.planerare) ?? viewer;
  const [tidslinjeDialogFor, setTidslinjeDialogFor] = useState<Atgard | null>(null);

  const mina = atgarder
    .filter((a) => a.tilldeladePersonIds.includes(viewer.id) && a.tillstand !== "klar")
    .sort(
      (a, b) =>
        PRIORITETSVIKT[a.prioritet] - PRIORITETSVIKT[b.prioritet] ||
        (a.skapadDatum < b.skapadDatum ? -1 : 1),
    );
  const [forsta, ...resten] = mina;
  const forstaRum = forsta ? getRumById(forsta.rumId) : undefined;

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      {forsta && (
        <Rost className="mb-5 flex gap-3">
          <Avatar initial={planerare.initial} farg={planerare.avatarfarg} storlek={26} />
          <div className="flex-1">
            <p className="text-[13.5px] leading-normal text-bakgrund">
              {planerare.namn} la <strong>{forsta.rubrik}</strong> på dig.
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
        <Avatar initial={viewer.initial} farg={viewer.avatarfarg} storlek={36} />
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
              <Avatar initial={planerare.initial} farg={planerare.avatarfarg} storlek={22} />
              <span className="text-[11px] font-medium uppercase tracking-[1px] text-text-svag">
                {planerare.namn} planerade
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
            const rum = getRumById(atgard.rumId);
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
              Du kan lägga till saker och markera dina klara.{" "}
              <strong className="text-mork">{planerare.namn} planerar</strong> — det du dumpar hamnar i{" "}
              {planerare.namn}s kö.
            </p>
          </div>
        </>
      ) : (
        <>
          <h1 className="mb-2 font-fraunces text-[25px] leading-tight text-mork">
            Inget ligger på dig just nu, {viewer.namn}.
          </h1>
          <p className="text-sm leading-relaxed text-text-svag">
            {planerare.namn} planerar — det du lägger till hamnar i {planerare.namn}s kö.
          </p>
        </>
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
