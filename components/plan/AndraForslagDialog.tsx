"use client";

import { useId, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Beslut } from "@/components/ui/Beslut";
import { RadioRow } from "@/components/ui/RadioRow";
import { useRumData } from "@/lib/RumDataContext";
import type { Atgard, Prioritet } from "@/lib/types";

type AndraForslagDialogProps = {
  atgard: Atgard;
  /** "Ändra förslaget" på förslagskortet; uppgiftsdetaljen ändrar en redan bekräftad åtgärd. */
  titel?: string;
  open: boolean;
  onClose: () => void;
};

const PRIORITETER: { value: Prioritet; beskrivning: string }[] = [
  { value: "Gör snart", beskrivning: "Risk för skada eller behövs i vardagen." },
  { value: "Kan vänta", beskrivning: "Inget som blir värre av att vänta." },
];

/**
 * Rätta rum och prioritet — från förslagskortets "Ändra" (skärm 1) innan
 * förslaget bekräftas, och från uppgiftsdetaljen (skärm 2). Alla i
 * hushållet får ändra; det finns ingen planerarrätt.
 */
export function AndraForslagDialog({ atgard, titel = "Ändra förslaget", open, onClose }: AndraForslagDialogProps) {
  const { rum, andraRumOchPrioritet } = useRumData();
  const rumfaltId = useId();
  const [rumId, setRumId] = useState(atgard.rumId);
  const [prioritet, setPrioritet] = useState<Prioritet>(atgard.prioritet);

  function spara() {
    andraRumOchPrioritet(atgard.id, { rumId, prioritet });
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
            key={alt.value}
            name={`prioritet-${atgard.id}`}
            label={alt.value}
            description={alt.beskrivning}
            checked={prioritet === alt.value}
            onChange={() => setPrioritet(alt.value)}
          />
        ))}
      </fieldset>

      <Beslut variant="primar" className="mt-4 min-h-[52px] w-full text-[15px]" onClick={spara}>
        Spara ändringar
      </Beslut>
      <button type="button" className="min-h-[44px] w-full text-[13px] text-text-svag" onClick={onClose}>
        Avbryt
      </button>
    </Dialog>
  );
}
