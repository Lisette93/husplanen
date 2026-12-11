"use client";

import { useId, useRef, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { formateraDagOchManad, getAktuellPerson, getPersoner } from "@/lib/data";
import { useRumData } from "@/lib/RumDataContext";
import { visaKvitto } from "@/lib/kvitto";
import { formateraTotal, forslagPaVerkligKostnad } from "@/lib/kostnad";
import type { Atgard } from "@/lib/types";

const FIRMA = "firma";

type TidslinjeDialogProps = {
  atgard: Atgard;
  open: boolean;
  onClose: () => void;
};

/** Skärm 23 — visas direkt efter klarmarkering. Blockerar aldrig själva markeringen. */
export function TidslinjeDialog({ atgard, open, onClose }: TidslinjeDialogProps) {
  const { laggTillTidslinjepost } = useRumData();
  const sparaKnappRef = useRef<HTMLButtonElement>(null);
  const faltId = useId();

  // QA-R11-02: fältet är tomt, så att en gissning aldrig sparas som verklig kostnad av
  // misstag. Uppskattningen står under fältet, och "Använd uppskattningen" fyller i den
  // för den som inte vet det exakta beloppet.
  const uppskattning = atgard.uppskattadKostnad;
  const [kostnad, setKostnad] = useState("");
  // "Vem gjorde det?": någon i hushållet (person-id) eller FIRMA, med firmans namn i ett eget fält.
  // QA-R13-02: förval är den som var tilldelad (den första om flera), annars den aktuella personen.
  const forvaldVem = () =>
    atgard.tilldeladePersonIds.find((id) => getPersoner().some((p) => p.id === id)) ?? getAktuellPerson().id;
  const [vem, setVem] = useState<string>(forvaldVem);
  const [leverantor, setLeverantor] = useState("");
  const [kvitto, setKvitto] = useState(false);
  const [garantiAktiv, setGarantiAktiv] = useState(false);
  const [garantiAr, setGarantiAr] = useState("");

  function nollstall() {
    setKostnad("");
    setVem(forvaldVem());
    setLeverantor("");
    setKvitto(false);
    setGarantiAktiv(false);
    setGarantiAr("");
  }

  function spara() {
    const nu = new Date();
    laggTillTidslinjepost({
      typ: "atgard",
      datum: nu.toISOString().slice(0, 10),
      rumId: atgard.rumId,
      rubrik: atgard.rubrik,
      kostnad: kostnad ? Number(kostnad) : null,
      leverantor: vem === FIRMA ? leverantor.trim() || null : null,
      garantidatum: garantiAktiv && garantiAr ? garantiAr : null,
      kvitto,
      foton: 0,
      utforarePersonId: vem === FIRMA ? null : vem,
      kalla: "uppgift",
      atgardId: atgard.id,
    });
    visaKvitto("Klart · sparat i Tidslinjen");
    nollstall();
    onClose();
  }

  function hoppaOver() {
    visaKvitto("Markerad som klar");
    nollstall();
    onClose();
  }

  return (
    <Dialog open={open} onClose={hoppaOver} labelledBy={`${faltId}-rubrik`} variant="gron" initialFocusRef={sparaKnappRef}>
      <div className="mb-6 flex flex-col items-center text-center">
        <span
          aria-hidden="true"
          className="mb-4 flex h-16 w-16 items-center justify-center rounded-pill bg-papper text-[28px] text-gron"
        >
          ✓
        </span>
        <p className="mb-1.5 font-fraunces text-[26px] leading-[1.2] text-bakgrund">{atgard.rubrik}</p>
        <p className="text-sm text-gron-ljus">
          Bra jobbat! Markerad som klar {formateraDagOchManad(new Date())}.
        </p>
      </div>

      <div className="mb-4 rounded-papper border border-ram bg-papper p-5">
        <div className="mb-1.5 text-[10px] font-medium uppercase tracking-[1.5px] text-terra">Värt att spara</div>
        <h2 id={`${faltId}-rubrik`} className="mb-1 font-fraunces text-[21px] leading-[1.25] text-mork">
          Lägg till i Tidslinjen?
        </h2>
        <p className="mb-4 text-[13px] leading-normal text-text-svag">
          Bra att ha kvar för garanti och framtida underhåll.
        </p>
      <label htmlFor={`${faltId}-kostnad`} className="mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
        Vad kostade det?
      </label>
      <div className="mb-2.5 flex min-h-[48px] items-center justify-between rounded-beslut border border-kontroll px-[14px] focus-within:outline focus-within:outline-[3px] focus-within:outline-terra focus-within:outline-offset-2">
        <input
          id={`${faltId}-kostnad`}
          type="number"
          min={0}
          inputMode="numeric"
          placeholder="0"
          value={kostnad}
          onChange={(event) => setKostnad(event.target.value)}
          aria-describedby={uppskattning ? `${faltId}-uppskattat` : undefined}
          className="w-full self-stretch bg-transparent text-[15px] text-mork placeholder:text-text-svag focus:outline-none"
        />
        <span className="shrink-0 text-[13px] text-text-svag">kr</span>
      </div>
      {uppskattning && (
        <div className="-mt-1 mb-2.5 flex flex-wrap items-center justify-between gap-x-3">
          <p id={`${faltId}-uppskattat`} className="text-xs text-text-svag">
            Uppskattat: {formateraTotal(uppskattning)}
          </p>
          <button
            type="button"
            onClick={() => setKostnad(String(forslagPaVerkligKostnad(uppskattning)))}
            className="min-h-[44px] text-[13px] font-medium text-terra"
          >
            Använd uppskattningen
          </button>
        </div>
      )}

      <label htmlFor={`${faltId}-vem`} className="mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
        Vem gjorde det?
      </label>
      <select
        id={`${faltId}-vem`}
        value={vem}
        onChange={(event) => setVem(event.target.value)}
        className="mb-2.5 min-h-[48px] w-full rounded-beslut border border-kontroll bg-papper px-[14px] text-sm text-mork focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
      >
        {getPersoner().map((person) => (
          <option key={person.id} value={person.id}>
            {person.namn}
          </option>
        ))}
        <option value={FIRMA}>Firma</option>
      </select>
      {vem === FIRMA && (
        <>
          <label htmlFor={`${faltId}-leverantor`} className="mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
            Firmans namn
          </label>
          <input
            id={`${faltId}-leverantor`}
            type="text"
            placeholder="T.ex. Uppsala VVS"
            value={leverantor}
            onChange={(event) => setLeverantor(event.target.value)}
            className="mb-2.5 min-h-[48px] w-full rounded-beslut border border-kontroll px-[14px] text-sm text-mork placeholder:text-text-svag focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
          />
        </>
      )}

      <div className="flex gap-2">
        <button
          onClick={() => setKvitto((forra) => !forra)}
          className={`min-h-[44px] flex-1 rounded-pill border-[1.5px] border-dashed text-[13px] font-medium ${
            kvitto ? "border-gron text-gron" : "border-streckad text-terra"
          }`}
        >
          {kvitto ? "✓ Kvitto" : "+ Kvitto"}
        </button>
        {garantiAktiv ? (
          <input
            type="text"
            inputMode="numeric"
            placeholder="År"
            aria-label="Garanti till år"
            autoFocus
            value={garantiAr}
            onChange={(event) => setGarantiAr(event.target.value)}
            className="min-h-[44px] flex-1 rounded-pill border-[1.5px] border-gron px-3 text-center text-[13px] text-mork focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
          />
        ) : (
          <button
            onClick={() => setGarantiAktiv(true)}
            className="min-h-[44px] flex-1 rounded-pill border-[1.5px] border-dashed border-streckad text-[13px] font-medium text-terra"
          >
            + Garanti
          </button>
        )}
      </div>

      </div>

      <div className="flex flex-col gap-2">
        {/* På grön yta: ljus knapp med grön text och ljus fokusram (som sorteringens QA-24). */}
        <button
          ref={sparaKnappRef}
          type="button"
          onClick={spara}
          className="inline-flex min-h-[52px] w-full items-center justify-center rounded-beslut bg-bakgrund px-4 text-[14.5px] font-medium text-gron outline-offset-2 outline-bakgrund focus-visible:outline-[3px]"
        >
          Spara i Tidslinjen <span aria-hidden="true">&nbsp;→</span>
        </button>
        <button
          type="button"
          onClick={hoppaOver}
          className="min-h-[44px] text-[13.5px] text-gron-ljus outline-offset-2 outline-bakgrund focus-visible:outline-[3px]"
        >
          Hoppa över
        </button>
      </div>
    </Dialog>
  );
}
