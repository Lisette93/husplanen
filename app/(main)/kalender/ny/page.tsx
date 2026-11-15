"use client";

import { useId, useState } from "react";
import { useTillbaka } from "@/components/nav/AppHistorik";
import { TextField } from "@/components/ui/TextField";
import { RadioRow } from "@/components/ui/RadioRow";
import { formateraTidslinjedatum, getPersoner } from "@/lib/data";
import { idag, plusDagar, tillfallen, veckodagFor, VECKODAGAR } from "@/lib/kalender";
import { visaKvitto } from "@/lib/kvitto";
import { useRumData } from "@/lib/RumDataContext";
import type { Upprepning } from "@/lib/types";

const UPPREPNINGAR: { value: Upprepning; label: string }[] = [
  { value: "varje-vecka", label: "Varje vecka" },
  { value: "varannan-vecka", label: "Varannan vecka" },
  { value: "varje-manad", label: "Varje månad" },
];

const SELECT_KLASS =
  "min-h-[52px] w-full rounded-beslut border border-kontroll bg-papper px-[14px] text-sm text-mork focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2";
const ETIKETT_KLASS = "mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag";

/**
 * Ny återkommande syssla ("+" i Kalender): titel, hur ofta, vilken dag och vem.
 * Fasta val — ingen fri upprepningsregel (BUILD_PLAN: recurring-rule-editor är
 * utanför planen).
 */
export default function NySysslaPage() {
  const tillbaka = useTillbaka("/kalender");
  const { skapaSyssla } = useRumData();
  const personer = getPersoner();
  const dagId = useId();
  const vemId = useId();
  const startDatum = idag();

  const [titel, setTitel] = useState("");
  const [upprepning, setUpprepning] = useState<Upprepning>("varje-vecka");
  const [veckodag, setVeckodag] = useState(() => veckodagFor(startDatum));
  const [dagIManaden, setDagIManaden] = useState(() => Number(startDatum.slice(8, 10)));
  const [personId, setPersonId] = useState("");

  const giltig = titel.trim().length > 0;
  const manatlig = upprepning === "varje-manad";

  function spara() {
    if (!giltig) return;
    const ny = {
      titel: titel.trim(),
      upprepning,
      ...(manatlig ? { dagIManaden } : { veckodag }),
      startDatum,
      personId: personId || null,
    };
    skapaSyssla(ny);
    // Första tillfället inom två månader (en månadssyssla kan ligga nästan en månad bort).
    const forsta = tillfallen({ ...ny, id: "", avbockade: [] }, startDatum, plusDagar(startDatum, 62))[0];
    const nar =
      forsta === startDatum
        ? "idag"
        : forsta && `${VECKODAGAR[veckodagFor(forsta) - 1]} ${formateraTidslinjedatum(forsta)}`;
    visaKvitto(nar ? `Sysslan är skapad · första gången ${nar}` : "Sysslan är skapad");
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
          {manatlig ? "Vilket datum?" : "Vilken dag?"}
        </label>
        {manatlig ? (
          <select
            id={dagId}
            value={dagIManaden}
            onChange={(event) => setDagIManaden(Number(event.target.value))}
            className={SELECT_KLASS}
          >
            {Array.from({ length: 31 }, (_, i) => i + 1).map((dag) => (
              <option key={dag} value={dag}>
                Den {dag}:e{dag > 28 ? " (sista dagen i kortare månader)" : ""}
              </option>
            ))}
          </select>
        ) : (
          <select
            id={dagId}
            value={veckodag}
            onChange={(event) => setVeckodag(Number(event.target.value))}
            className={SELECT_KLASS}
          >
            {VECKODAGAR.map((namn, i) => (
              <option key={namn} value={i + 1}>
                {namn.charAt(0).toUpperCase() + namn.slice(1)}
              </option>
            ))}
          </select>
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
