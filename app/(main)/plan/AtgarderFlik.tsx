"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Papper } from "@/components/ui/Papper";
import { Beslut } from "@/components/ui/Beslut";
import { Avatar } from "@/components/ui/Avatar";
import { AndraForslagDialog } from "@/components/plan/AndraForslagDialog";
import { getPerson, formateraNarTillagd, uppraknaNamn } from "@/lib/data";
import { useRumData } from "@/lib/RumDataContext";
import type { Atgard, Prioritet, Rum } from "@/lib/types";

const PRIORITETSORDNING: Prioritet[] = ["Gör snart", "Kan vänta"];

function avsandarrad(atgard: Atgard): string {
  if (atgard.avsandare.typ === "app") return "Husplanen föreslår";
  const person = getPerson(atgard.avsandare.personId);
  return `${person?.namn ?? "Någon"} la till · ${formateraNarTillagd(atgard.skapadDatum)}`;
}

function avsandaravatar(atgard: Atgard) {
  if (atgard.avsandare.typ === "app") {
    return <Avatar initial="H" farg="#2C2416" />;
  }
  const person = getPerson(atgard.avsandare.personId);
  return <Avatar initial={person?.initial ?? "?"} farg={person?.avatarfarg ?? "#7A5E4C"} />;
}

function ForslagskortExpanderat({
  atgard,
  rum,
  onBekrafta,
  fokusera = false,
}: {
  atgard: Atgard;
  rum?: Rum;
  onBekrafta: () => void;
  /** Sant när kortet just fällts ut från en kompakt rad — då får rubriken fokus en gång. */
  fokusera?: boolean;
}) {
  const [visaAndra, setVisaAndra] = useState(false);
  const harFokuserat = useRef(false);

  return (
    <Papper variant="streckad" className="mb-2 flex flex-col">
      <div className="mb-2 flex items-center gap-2">
        {avsandaravatar(atgard)}
        <span className="text-[11px] font-medium uppercase tracking-[1px] text-text-svag">
          {avsandarrad(atgard)}
        </span>
      </div>
      <h3
        tabIndex={-1}
        ref={(el) => {
          if (el && fokusera && !harFokuserat.current) {
            harFokuserat.current = true;
            el.focus();
          }
        }}
        className="mb-1.5 font-fraunces text-lg text-mork"
      >
        {atgard.rubrik}
      </h3>
      <p className="mb-3 text-[13px] leading-normal text-text">
        <strong className="text-mork">Därför:</strong> {atgard.motivering} Husplanen föreslår{" "}
        {rum?.namn} · {atgard.prioritet}.
      </p>
      <div className="flex gap-2">
        <Beslut variant="primar" className="flex-1" onClick={onBekrafta}>
          Bekräfta
        </Beslut>
        <Beslut variant="sekundar" className="px-[18px]" onClick={() => setVisaAndra(true)}>
          Ändra
        </Beslut>
      </div>
      <AndraForslagDialog
        key={visaAndra ? `${atgard.id}-oppen` : `${atgard.id}-stangd`}
        atgard={atgard}
        open={visaAndra}
        onClose={() => setVisaAndra(false)}
      />
    </Papper>
  );
}

/**
 * QA-19: ett tryck fäller ut raden till hela förslagskortet (med Därför-raden,
 * Bekräfta och Ändra) — ett förslag bekräftas aldrig utan att det syns.
 */
function ForslagsradKompakt({
  atgard,
  rum,
  onOppna,
}: {
  atgard: Atgard;
  rum?: Rum;
  onOppna: () => void;
}) {
  return (
    <Papper
      as="button"
      variant="streckad"
      className="mb-2 flex w-full items-center gap-3 text-left"
      aria-expanded={false}
      onClick={onOppna}
    >
      <span className="sr-only">Visa förslaget:</span>
      {avsandaravatar(atgard)}
      <span className="flex-1">
        <span className="block text-sm font-medium text-mork">{atgard.rubrik}</span>
        <span className="block text-xs text-text-svag">
          {rum?.namn} · {atgard.prioritet}
        </span>
      </span>
      <span aria-hidden="true" className="px-1 text-lg text-text-svag">
        ›
      </span>
    </Papper>
  );
}

function BekraftadRad({ atgard, rum }: { atgard: Atgard; rum?: Rum }) {
  const tilldelad = atgard.tilldeladePersonIds
    .map((id) => getPerson(id)?.namn)
    .filter((namn): namn is string => Boolean(namn));

  return (
    <Link href={`/plan/${atgard.id}`} className="mb-2 block">
    <Papper className="flex items-start gap-3 border-none">
      <span className="mt-1.5 h-[9px] w-[9px] shrink-0 rounded-pill bg-terra" />
      <span className="flex-1">
        <span className="mb-0.5 block text-sm font-medium text-mork">{atgard.rubrik}</span>
        <span className="flex items-center justify-between">
          <span className="text-xs text-text-svag">
            {atgard.prioritet} · {rum?.namn}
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
    </Papper>
    </Link>
  );
}

export function AtgarderFlik() {
  const { atgarder: allaAtgarder, rum, bekraftaAtgard } = useRumData();
  const [visaAlla, setVisaAlla] = useState(false);
  // Det utfällda förslaget: det användaren tryckt fram, annars det första i kön.
  const [valtForslagId, setValtForslagId] = useState<string | null>(null);

  const rumForId = (rumId: string) => rum.find((r) => r.id === rumId);
  const atgarder = allaAtgarder.filter((a) => a.tillstand !== "klar");
  const foreslagna = atgarder.filter((a) => a.tillstand === "foreslagen");
  const bekraftade = atgarder.filter((a) => a.tillstand === "bekraftad");
  const dolda = Math.max(foreslagna.length - 2, 0);
  const oppetId = foreslagna.some((a) => a.id === valtForslagId) ? valtForslagId : foreslagna[0]?.id;
  const synligaForslag = visaAlla ? foreslagna : foreslagna.slice(0, 2);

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
          <br />
          Det är helt okej.
        </h2>
        <p className="text-sm leading-relaxed text-text-svag">
          Släng in det första du kommer på — en droppande kran, en tanke om taket. Vi föreslår rum
          och ordning, du bekräftar.
        </p>
        <div className="flex flex-col gap-2">
          <Link
            href="/onboarding/dump"
            className="flex min-h-[52px] items-center justify-center rounded-beslut bg-gron text-[15px] font-medium text-bakgrund"
          >
            Dumpa något →
          </Link>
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
      <div className="mb-1.5 text-[10px] font-medium uppercase tracking-[1.5px] text-terra">
        Alla rum
      </div>
      <h2 className="mb-1 font-fraunces text-2xl text-mork">Alla åtgärder.</h2>
      <p className="mb-5 text-[13px] text-text-svag">
        {bekraftade.length} planerade · {foreslagna.length} väntar på dig
      </p>

      {foreslagna.length > 0 && (
        <>
          <div className="mb-2 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
            Väntar på bekräftelse
          </div>
          {synligaForslag.map((atgard) =>
            atgard.id === oppetId ? (
              <ForslagskortExpanderat
                key={atgard.id}
                atgard={atgard}
                rum={rumForId(atgard.rumId)}
                onBekrafta={() => bekraftaAtgard(atgard.id)}
                fokusera={atgard.id === valtForslagId}
              />
            ) : (
              <ForslagsradKompakt
                key={atgard.id}
                atgard={atgard}
                rum={rumForId(atgard.rumId)}
                onOppna={() => setValtForslagId(atgard.id)}
              />
            ),
          )}
          {!visaAlla && dolda > 0 && (
            <button
              className="mb-3 min-h-[44px] py-2.5 text-left text-sm font-medium text-terra"
              onClick={() => setVisaAlla(true)}
            >
              {dolda === 1 ? "Visa den tredje →" : `Visa ${dolda} till →`}
            </button>
          )}
        </>
      )}

      {PRIORITETSORDNING.map((prioritet) => {
        const grupp = bekraftade.filter((a) => a.prioritet === prioritet);
        if (grupp.length === 0) return null;
        return (
          <div key={prioritet}>
            <div className="mb-2 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
              {prioritet}
            </div>
            {grupp.map((atgard) => (
              <BekraftadRad key={atgard.id} atgard={atgard} rum={rumForId(atgard.rumId)} />
            ))}
          </div>
        );
      })}
    </div>
  );
}
