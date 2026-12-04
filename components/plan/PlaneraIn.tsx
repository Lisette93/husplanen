"use client";

import { useId, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Beslut } from "@/components/ui/Beslut";
import { idag } from "@/lib/kalender";
import { useRumData } from "@/lib/RumDataContext";
import { cn } from "@/lib/cn";
import type { Atgard } from "@/lib/types";

const KORTA_MANADER = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];

/** "15 dec", eller "15 jan 2027" när det inte är i år. */
export function kortDatum(datum: string): string {
  const text = `${Number(datum.slice(8, 10))} ${KORTA_MANADER[Number(datum.slice(5, 7)) - 1]}`;
  return datum.slice(0, 4) === idag().slice(0, 4) ? text : `${text} ${datum.slice(0, 4)}`;
}

function KalenderGlyf() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-[1em] w-[1em] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.25" y="3.25" width="11.5" height="10.5" rx="1.5" />
      <path d="M2.25 6.5h11.5M5.5 1.75v3M10.5 1.75v3" />
    </svg>
  );
}

/**
 * "Planera in" på åtgärdskorten i Plan och i uppgiftsdetaljen: öppnar ett
 * datumval och sätter "När?" (syns i Kalender). Med datum visar knappen
 * datumet, t.ex. "15 dec", och öppnar samma val för att ändra eller ta bort det.
 */
export function PlaneraIn({ atgard, className }: { atgard: Atgard; className?: string }) {
  const { setNarDatum } = useRumData();
  const [oppen, setOppen] = useState(false);
  const etikett = atgard.narDatum ? kortDatum(atgard.narDatum) : "Planera in";

  return (
    <>
      <button
        type="button"
        onClick={() => setOppen(true)}
        aria-label={atgard.narDatum ? `${etikett}, ändra datum för ${atgard.rubrik}` : `Planera in ${atgard.rubrik}`}
        className={cn("inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-medium text-terra", className)}
      >
        <KalenderGlyf />
        {etikett}
      </button>
      {oppen && (
        <PlaneraInDialog
          atgard={atgard}
          onClose={() => setOppen(false)}
          onSpara={(datum) => {
            setNarDatum(atgard.id, datum);
            setOppen(false);
          }}
        />
      )}
    </>
  );
}

function PlaneraInDialog({
  atgard,
  onClose,
  onSpara,
}: {
  atgard: Atgard;
  onClose: () => void;
  onSpara: (datum: string | null) => void;
}) {
  const faltId = useId();
  const [datum, setDatum] = useState(atgard.narDatum ?? "");
  // QA-R15-02: ett datum som redan har passerat går inte att välja.
  const forsta = idag();
  const passerat = datum !== "" && datum < forsta;

  return (
    <Dialog open onClose={onClose} title="Planera in">
      <p className="mb-4 text-[13px] text-text-svag">{atgard.rubrik}</p>
      <label
        htmlFor={faltId}
        className="mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag"
      >
        När?
      </label>
      <input
        id={faltId}
        type="date"
        min={forsta}
        value={datum}
        aria-invalid={passerat || undefined}
        aria-describedby={passerat ? `${faltId}-passerat` : undefined}
        onChange={(event) => setDatum(event.target.value)}
        className="min-h-[52px] w-full rounded-beslut border border-kontroll bg-papper px-[14px] text-sm text-mork focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
      />
      {passerat && (
        <p id={`${faltId}-passerat`} className="mt-2 text-[13px] leading-normal text-fara">
          Datumet har redan passerat. Välj idag eller ett senare datum.
        </p>
      )}
      <Beslut
        variant="primar"
        className={`mt-4 min-h-[52px] w-full text-[15px] ${datum && !passerat ? "" : "opacity-40"}`}
        disabled={!datum || passerat}
        onClick={() => onSpara(datum)}
      >
        Spara
      </Beslut>
      {atgard.narDatum && (
        <button
          type="button"
          onClick={() => onSpara(null)}
          className="min-h-[44px] w-full text-[13px] font-medium text-terra"
        >
          Ta bort datumet
        </button>
      )}
      <button type="button" className="min-h-[44px] w-full text-[13px] text-text-svag" onClick={onClose}>
        Avbryt
      </button>
    </Dialog>
  );
}
