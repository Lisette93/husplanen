"use client";

import { useId, useState } from "react";
import { useTillbaka } from "@/components/nav/AppHistorik";
import { TextField } from "@/components/ui/TextField";
import { RadioRow } from "@/components/ui/RadioRow";
import { formateraTidslinjedatum, getPersoner } from "@/lib/data";
import { idag, veckodagFor, VECKODAGAR } from "@/lib/kalender";
import { visaKvitto } from "@/lib/kvitto";
import { useRumData } from "@/lib/RumDataContext";
import type { Upprepning } from "@/lib/types";

const UPPREPNINGAR: { value: Upprepning; label: string }[] = [
  { value: "varje-vecka", label: "Varje vecka" },
  { value: "varannan-vecka", label: "Varannan vecka" },
  { value: "varje-manad", label: "Varje månad" },
  { value: "var-tredje-manad", label: "Var tredje månad" },
  { value: "varje-halvar", label: "Varje halvår" },
  { value: "varje-ar", label: "Varje år" },
];

const VECKOVIS: Upprepning[] = ["varje-vecka", "varannan-vecka"];

const SELECT_KLASS =
  "min-h-[52px] w-full rounded-beslut border border-kontroll bg-papper px-[14px] text-sm text-mork focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2";
const ETIKETT_KLASS = "mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag";

/**
 * Ny återkommande syssla ("+" i Kalender): titel, hur ofta, första gången och
 * vem. Veckodag och dag i månaden räknas ut från datumet för första gången.
 * Fasta val — ingen fri upprepningsregel (BUILD_PLAN: recurring-rule-editor är
 * utanför planen).
 */
export default function NySysslaPage() {
  const tillbaka = useTillbaka("/kalender");
  const { skapaSyssla } = useRumData();
  const personer = getPersoner();
  const dagId = useId();
  const vemId = useId();
  const idagDatum = idag();

  const [titel, setTitel] = useState("");
  const [upprepning, setUpprepning] = useState<Upprepning>("varje-vecka");
  const [startDatum, setStartDatum] = useState(idagDatum);
  const [personId, setPersonId] = useState("");

  // Första gången kan inte ligga bakåt i tiden (date-fältets min hindrar inte inskrivna datum).
  const giltigtDatum = /^\d{4}-\d{2}-\d{2}$/.test(startDatum) && startDatum >= idagDatum;
  const giltig = titel.trim().length > 0 && giltigtDatum;

  function spara() {
    if (!giltig) return;
    skapaSyssla({
      titel: titel.trim(),
      upprepning,
      ...(VECKOVIS.includes(upprepning)
        ? { veckodag: veckodagFor(startDatum) }
        : { dagIManaden: Number(startDatum.slice(8, 10)) }),
      startDatum,
      personId: personId || null,
    });
    const nar =
      startDatum === idagDatum
        ? "idag"
        : `${VECKODAGAR[veckodagFor(startDatum) - 1]} ${formateraTidslinjedatum(startDatum)}`;
    visaKvitto(`Sysslan är skapad · första gången ${nar}`);
    // Tillbaka dit man kom ifrån (QA-16), inte push, så formuläret inte ligger kvar i historiken.
    tillbaka();
  }

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <div className="mb-4.5 flex items-center justify-between">
        <button type="button" onClick={tillbaka} className="min-h-[44px] min-w-[44px] py-3 text-[13px] text-text-svag">
          Avbryt
        </button>
        <h1 className="font-fraunces text-[17px] text-mork">Ny syssla</h1>
        <button
          onClick={spara}
          disabled={!giltig}
          className={`min-h-[44px] min-w-[44px] py-3 text-[13px] font-medium ${giltig ? "text-terra" : "text-streckad"}`}
        >
          Spara
        </button>
      </div>

      <div className="mb-5">
        <TextField
          label="Vad ska göras?"
          placeholder="T.ex. Ställa ut soptunnan"
          value={titel}
          onChange={(event) => setTitel(event.target.value)}
        />
      </div>

      <fieldset className="mb-5">
        <legend className={ETIKETT_KLASS}>Hur ofta?</legend>
        {UPPREPNINGAR.map((alt) => (
          <RadioRow
            key={alt.value}
            name="upprepning"
            label={alt.label}
            checked={upprepning === alt.value}
            onChange={() => setUpprepning(alt.value)}
          />
        ))}
      </fieldset>

      <div className="mb-5">
        <label htmlFor={dagId} className={ETIKETT_KLASS}>
          Första gången
        </label>
        <input
          id={dagId}
          type="date"
          value={startDatum}
          min={idagDatum}
          onChange={(event) => setStartDatum(event.target.value)}
          aria-invalid={!giltigtDatum}
          aria-describedby={giltigtDatum ? undefined : `${dagId}-fel`}
          className={SELECT_KLASS}
        />
        {!giltigtDatum && (
          <p id={`${dagId}-fel`} className="mt-1.5 text-xs text-fara">
            Välj idag eller ett senare datum.
          </p>
        )}
      </div>

      <div className="mb-5">
        <label htmlFor={vemId} className={ETIKETT_KLASS}>
          Vem gör den?
        </label>
        <select id={vemId} value={personId} onChange={(event) => setPersonId(event.target.value)} className={SELECT_KLASS}>
          <option value="">Ingen särskild</option>
          {personer.map((p) => (
            <option key={p.id} value={p.id}>
              {p.namn}
            </option>
          ))}
        </select>
      </div>
    </main>
  );
}
