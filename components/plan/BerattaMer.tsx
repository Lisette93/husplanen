"use client";

import { useId, useState } from "react";
import { Beslut } from "@/components/ui/Beslut";
import { bedomIgen, BedomningError } from "@/lib/bedomIgen";
import { visaKvitto } from "@/lib/kvitto";
import { useRumData } from "@/lib/RumDataContext";
import type { Atgard } from "@/lib/types";

/**
 * "Berätta mer" i uppgiftsdetaljen: AI:ns följdfråga som rubrik, ett svar och
 * "Bedöm igen", som låter AI:n bedöma just den här åtgärden på nytt med svaret
 * (prio, motivering, tid och kostnad). Tid och kostnad som användaren valt
 * själv står kvar (QA-R13-04). Svaret sparas och står kvar i fältet.
 */
export function BerattaMer({ atgard, rumNamn }: { atgard: Atgard; rumNamn?: string }) {
  const { uppdateraBedomning } = useRumData();
  const rubrikId = useId();
  const [svar, setSvar] = useState(atgard.foljdsvar ?? "");
  const [bedomer, setBedomer] = useState(false);
  const [fel, setFel] = useState<string | null>(null);

  async function bedom() {
    const rent = svar.trim();
    if (!rent || bedomer) return;
    setBedomer(true);
    setFel(null);
    try {
      const bedomning = await bedomIgen(atgard, rumNamn, rent);
      uppdateraBedomning(atgard.id, { ...bedomning, foljdsvar: rent });
      visaKvitto(`Bedömd igen · ${bedomning.prioritet}`);
    } catch (error) {
      setFel(error instanceof BedomningError ? error.message : "Något gick fel. Försök igen.");
    } finally {
      setBedomer(false);
    }
  }

  const tom = svar.trim().length === 0;

  return (
    <section aria-labelledby={rubrikId} className="mb-5">
      <div className="mb-1 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">Berätta mer</div>
      <h2 id={rubrikId} className="mb-2 font-fraunces text-[19px] leading-snug text-mork">
        {atgard.foljdfraga}
      </h2>
      <textarea
        aria-labelledby={rubrikId}
        value={svar}
        onChange={(event) => setSvar(event.target.value)}
        readOnly={bedomer}
        maxLength={500}
        rows={2}
        placeholder="Skriv ditt svar"
        className="min-h-[72px] w-full resize-none rounded-beslut border-[1.5px] border-kontroll bg-papper p-3.5 text-sm leading-relaxed text-mork placeholder:text-text-svag focus-visible:border-gron focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
      />
      {fel && (
        <p role="alert" className="mt-2 text-[13px] leading-normal text-fara">
          {fel}
        </p>
      )}
      <Beslut
        variant="sekundar"
        className={`mt-2 min-h-[48px] w-full text-sm ${tom ? "opacity-40" : ""}`}
        disabled={tom || bedomer}
        aria-busy={bedomer}
        onClick={bedom}
      >
        {bedomer ? "Bedömer …" : "Bedöm igen"}
      </Beslut>
    </section>
  );
}
