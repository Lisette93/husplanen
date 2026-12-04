"use client";

import { useId, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Beslut } from "@/components/ui/Beslut";
import { RadioRow } from "@/components/ui/RadioRow";
import { useRumData } from "@/lib/RumDataContext";
import { PRIORITETER, PRIORITETSBESKRIVNING } from "@/lib/prioritet";
import { rensaIntervall } from "@/lib/kostnad";
import type { Atgard, Prioritet } from "@/lib/types";

type AndraForslagDialogProps = {
  atgard: Atgard;
  titel?: string;
  open: boolean;
  onClose: () => void;
};

/**
 * Rätta rum, prioritet och uppskattad kostnad och välj ett valfritt
 * "När?"-datum (syns i Kalender) — från "Ändra" på Plans kort och i uppgiftsdetaljen (skärm 2).
 * Alla i hushållet får ändra; det finns ingen planerarrätt.
 */
export function AndraForslagDialog({ atgard, titel = "Ändra åtgärden", open, onClose }: AndraForslagDialogProps) {
  const { rum, andraRumOchPrioritet } = useRumData();
  const rumfaltId = useId();
  const [rumId, setRumId] = useState(atgard.rumId);
  const [prioritet, setPrioritet] = useState<Prioritet>(atgard.prioritet);
  const datumfaltId = useId();
  const [narDatum, setNarDatum] = useState(atgard.narDatum ?? "");
  const kostnadsfaltId = useId();
  const [kostnadMin, setKostnadMin] = useState(atgard.uppskattadKostnad ? String(atgard.uppskattadKostnad.min) : "");
  const [kostnadMax, setKostnadMax] = useState(atgard.uppskattadKostnad ? String(atgard.uppskattadKostnad.max) : "");

  function spara() {
    // Ett ensamt värde blir ett intervall på ett belopp; två tomma fält tar bort uppskattningen.
    const uppskattadKostnad =
      kostnadMin === "" && kostnadMax === ""
        ? null
        : rensaIntervall(Number(kostnadMin || kostnadMax), Number(kostnadMax || kostnadMin));
    const forra = atgard.uppskattadKostnad;
    const kostnadAndrad = forra?.min !== uppskattadKostnad?.min || forra?.max !== uppskattadKostnad?.max;
    andraRumOchPrioritet(atgard.id, {
      rumId,
      prioritet,
      narDatum: narDatum || null,
      uppskattadKostnad,
      kostnadAndrad,
    });
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} title={titel}>
      <p className="mb-4 text-[13px] text-text-svag">{atgard.rubrik}</p>

      <label
        htmlFor={rumfaltId}
        className="mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag"
      >
        Rum
      </label>
      <select
        id={rumfaltId}
        value={rumId}
        onChange={(event) => setRumId(event.target.value)}
        className="mb-4 min-h-[52px] w-full rounded-beslut border border-kontroll bg-papper px-[14px] text-sm text-mork focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
      >
        {rum.map((r) => (
          <option key={r.id} value={r.id}>
            {r.namn}
          </option>
        ))}
      </select>

      <fieldset>
        <legend className="mb-1.5 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
          Prioritet
        </legend>
        {PRIORITETER.map((alt) => (
          <RadioRow
            key={alt}
            name={`prioritet-${atgard.id}`}
            label={alt}
            description={PRIORITETSBESKRIVNING[alt]}
            checked={prioritet === alt}
            onChange={() => setPrioritet(alt)}
          />
        ))}
      </fieldset>

      <fieldset className="mt-4">
        <legend className="mb-1.5 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
          Uppskattad kostnad
        </legend>
        <div className="flex items-center gap-2">
          <label htmlFor={`${kostnadsfaltId}-min`} className="sr-only">
            Från, kronor
          </label>
          <input
            id={`${kostnadsfaltId}-min`}
            type="number"
            min={0}
            step={100}
            inputMode="numeric"
            placeholder="Från"
            value={kostnadMin}
            onChange={(event) => setKostnadMin(event.target.value)}
            className="min-h-[52px] w-0 flex-1 rounded-beslut border border-kontroll bg-papper px-[14px] text-sm text-mork placeholder:text-text-svag focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
          />
          <span aria-hidden="true" className="text-sm text-text-svag">–</span>
          <label htmlFor={`${kostnadsfaltId}-max`} className="sr-only">
            Till, kronor
          </label>
          <input
            id={`${kostnadsfaltId}-max`}
            type="number"
            min={0}
            step={100}
            inputMode="numeric"
            placeholder="Till"
            value={kostnadMax}
            onChange={(event) => setKostnadMax(event.target.value)}
            className="min-h-[52px] w-0 flex-1 rounded-beslut border border-kontroll bg-papper px-[14px] text-sm text-mork placeholder:text-text-svag focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
          />
          <span className="shrink-0 text-[13px] text-text-svag">kr</span>
        </div>
      </fieldset>

      <label
        htmlFor={datumfaltId}
        className="mt-4 mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag"
      >
        När? <span className="normal-case tracking-normal">(valfritt)</span>
      </label>
      <div className="flex items-center gap-2">
        <input
          id={datumfaltId}
          type="date"
          value={narDatum}
          onChange={(event) => setNarDatum(event.target.value)}
          className="min-h-[52px] flex-1 rounded-beslut border border-kontroll bg-papper px-[14px] text-sm text-mork focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
        />
        {narDatum && (
          <button
            type="button"
            onClick={() => setNarDatum("")}
            className="min-h-[44px] min-w-[44px] px-1 text-[13px] text-text-svag"
          >
            Inget datum
          </button>
        )}
      </div>

      <Beslut variant="primar" className="mt-4 min-h-[52px] w-full text-[15px]" onClick={spara}>
        Spara ändringar
      </Beslut>
      <button type="button" className="min-h-[44px] w-full text-[13px] text-text-svag" onClick={onClose}>
        Avbryt
      </button>
    </Dialog>
  );
}
