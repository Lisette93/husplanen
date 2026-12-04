"use client";

import { useId, useRef, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Beslut } from "@/components/ui/Beslut";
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
    <Dialog open={open} onClose={hoppaOver} title="Lägg till i Tidslinjen?" initialFocusRef={sparaKnappRef}>
      <div className="mb-2.5 flex items-center gap-2">
        <span className="flex min-h-[22px] min-w-[22px] items-center justify-center rounded-pill bg-gron text-[11px] text-bakgrund">
          ✓
        </span>
        <span className="text-[11px] font-medium uppercase tracking-[1.5px] text-gron">
          Klart · {formateraDagOchManad(new Date())}
        </span>
      </div>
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

      <div className="mb-4 flex gap-2">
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

      <div className="flex flex-col gap-2">
        <Beslut ref={sparaKnappRef} variant="primar" className="min-h-[48px] text-[14.5px]" onClick={spara}>
          Spara i Tidslinjen
        </Beslut>
        <button onClick={hoppaOver} className="min-h-[44px] text-[13.5px] text-text-svag">
          Hoppa över
        </button>
      </div>
    </Dialog>
  );
}
