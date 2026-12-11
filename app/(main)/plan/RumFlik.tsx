"use client";

import Link from "next/link";
import { Papper } from "@/components/ui/Papper";
import { Fack } from "@/components/ui/Fack";
import { Avatar } from "@/components/ui/Avatar";
import { RumTypIkon } from "@/components/icons/RumTypIkon";
import { getHus, getPersoner, uppraknaNamn, beraknaRumSekundartext, type RumSekundartext } from "@/lib/data";
import { husetsAlder } from "@/lib/hemStore";
import { useRumData } from "@/lib/RumDataContext";
import type { Rum } from "@/lib/types";

const VARIANT_FARG: Record<RumSekundartext["variant"], string> = {
  normal: "text-text-svag",
  varning: "text-varning",
  positiv: "text-gron",
};

function AntalPill({ antal }: { antal: number }) {
  if (antal === 0) return <span className="text-[12px] text-text-svag">—</span>;
  return (
    <span className="rounded-pill bg-ram-ljus px-[10px] py-[4px] text-[12px] text-text">
      {antal} {antal === 1 ? "åtgärd" : "åtgärder"}
    </span>
  );
}

function RumRad({
  rum,
  antalAtgarder,
  sekundartext,
  namnOverride,
}: {
  rum: Rum;
  antalAtgarder: number;
  sekundartext: RumSekundartext;
  namnOverride?: string;
}) {
  return (
    <Link href={`/plan/rum/${rum.id}`} className="mb-1 block">
      <Fack>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-fack bg-bakgrund">
          <RumTypIkon typ={rum.typ} namn={rum.namn} size={28} />
        </span>
        <span className="flex-1">
          <span className="block text-sm font-medium text-mork">{namnOverride ?? rum.namn}</span>
          <span className={`block text-xs ${VARIANT_FARG[sekundartext.variant]}`}>
            {sekundartext.text}
          </span>
        </span>
        <AntalPill antal={antalAtgarder} />
      </Fack>
    </Link>
  );
}

const BOSTADSTYP_RUBRIK = { villa: "Villa", radhus: "Radhus", lagenhet: "Lägenhet" } as const;

export function RumFlik() {
  const { rum, atgarder, tidslinjeposter } = useRumData();
  const hus = getHus();
  const personer = getPersoner();

  const inne = rum.filter((r) => r.grupp === "inne");
  const huskropp = rum.filter((r) => r.grupp === "huskropp");

  const antalOppna = (rumId: string) =>
    atgarder.filter((a) => a.rumId === rumId && a.tillstand !== "klar").length;
  const sekundar = (rumId: string) => beraknaRumSekundartext(rumId, { atgarder, tidslinjeposter });

  const sovrum = inne.find((r) => r.id === "sovrum");
  const hall = inne.find((r) => r.id === "hall");
  const sovrumTyst = sovrum && antalOppna(sovrum.id) === 0 && sekundar(sovrum.id).text === "Inget planerat";
  const hallTyst = hall && antalOppna(hall.id) === 0 && sekundar(hall.id).text === "Inget planerat";
  const slaIhopSovrumHall = Boolean(sovrum && hall && sovrumTyst && hallTyst);

  const inneAttVisa = slaIhopSovrumHall ? inne.filter((r) => r.id !== "hall") : inne;

  return (
    <div className="flex flex-1 flex-col">
      <Papper className="mb-5">
        <div className="mb-1.5 text-[10px] font-medium uppercase tracking-[1.5px] text-terra">
          Ert hus
        </div>
        {/* Onboardingen frågar inte efter adress, ort eller boyta — bara det steg 1 vet. */}
        <div className="mb-1 font-fraunces text-xl text-mork">{BOSTADSTYP_RUBRIK[hus.bostadstyp]}</div>
        <div className="mb-3 text-[12.5px] text-text-svag">
          {husetsAlder(hus) ? `Från ${husetsAlder(hus)} · klimatzon` : "Klimatzon"} {hus.klimatzon}
        </div>
        <div className="flex items-center gap-2.5 border-t border-ram-ljus pt-3">
          <div className="flex">
            {personer.map((person, index) => (
              <Avatar
                key={person.id}
                initial={person.initial}
                farg={person.avatarfarg}
                storlek={26}
                className={index > 0 ? "-ml-2 border-2 border-papper" : undefined}
              />
            ))}
          </div>
          <span className="text-[12.5px] text-text">{uppraknaNamn(personer.map((p) => p.namn))}</span>
        </div>
      </Papper>

      <div className="mb-2 text-[10px] font-medium uppercase tracking-[1.5px] text-text-svag">
        Inne
      </div>
      <div className="mb-5 flex flex-col">
        {inneAttVisa.length === 0 && <p className="text-sm text-text-svag">Inga rum inne än.</p>}
        {inneAttVisa.map((r) =>
          slaIhopSovrumHall && r.id === "sovrum" ? (
            <RumRad
              key="sovrum-hall"
              rum={r}
              namnOverride={`${r.namn} · ${hall!.namn}`}
              antalAtgarder={0}
              sekundartext={{ text: "Inget planerat", variant: "normal" }}
            />
          ) : (
            <RumRad key={r.id} rum={r} antalAtgarder={antalOppna(r.id)} sekundartext={sekundar(r.id)} />
          ),
        )}
      </div>

      <div className="mb-2 text-[10px] font-medium uppercase tracking-[1.5px] text-text-svag">
        Huskroppen
      </div>
      <div className="flex flex-col">
        {huskropp.length === 0 && <p className="text-sm text-text-svag">Inget av huskroppen än, som tak eller fasad.</p>}
        {huskropp.map((r) => (
          <RumRad key={r.id} rum={r} antalAtgarder={antalOppna(r.id)} sekundartext={sekundar(r.id)} />
        ))}
      </div>

      {/* QA-40: utan rum står rubrikerna annars tomma — visa vägen till ett nytt rum. */}
      {inneAttVisa.length === 0 && huskropp.length === 0 && (
        <Link
          href="/plan/rum/ny"
          className="mt-5 flex min-h-[44px] items-center justify-center rounded-beslut border-[1.5px] border-streckad px-4 text-sm text-text"
        >
          + Lägg till ett rum
        </Link>
      )}
    </div>
  );
}
