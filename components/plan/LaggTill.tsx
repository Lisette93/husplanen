"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Beslut } from "@/components/ui/Beslut";
import { getAktuellPerson } from "@/lib/data";
import { visaKvitto } from "@/lib/kvitto";
import { DumpSorteringError, efterPrioritet, sorteraDumptext, tillagdaText } from "@/lib/parseDump";
import { useRumData } from "@/lib/RumDataContext";
import { PRIORITETER } from "@/lib/prioritet";
import type { Prioritet } from "@/lib/types";

/**
 * "Lägg till" i Plan och på Hem: en knapp som öppnar en snabb panel nerifrån.
 * Det som skrivs sorteras av samma modell som onboardingens dump och hamnar
 * direkt i Plan; panelen stängs när sakerna är tillagda. Dumpsidan finns bara
 * i onboardingen. Prioriteten kan väljas för alla rader på en gång; rum, tid
 * och motivering sätter modellen ändå.
 */
export function LaggTill({ className, children }: { className?: string; children: ReactNode }) {
  const [oppen, setOppen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOppen(true)} className={className}>
        {children}
      </button>
      {oppen && <Snabbpanel onClose={() => setOppen(false)} />}
    </>
  );
}

function Snabbpanel({ onClose }: { onClose: () => void }) {
  const { rum, laggTillAtgarder } = useRumData();
  const faltId = useId();
  const [text, setText] = useState("");
  const prioritetsfaltId = useId();
  // "" = låt modellen välja.
  const [valdPrioritet, setValdPrioritet] = useState<Prioritet | "">("");
  const [sorterar, setSorterar] = useState(false);
  const [fel, setFel] = useState<string | null>(null);
  // Stängs panelen medan modellen arbetar läggs inget till.
  const stangdRef = useRef(false);

  function stang() {
    stangdRef.current = true;
    onClose();
  }

  async function laggTill() {
    if (!text.trim() || sorterar) return;
    setSorterar(true);
    setFel(null);
    try {
      const forslag = await sorteraDumptext(text, rum.map((r) => ({ id: r.id, namn: r.namn })));
      if (stangdRef.current) return;
      const personId = getAktuellPerson().id;
      const medPrioritet = valdPrioritet
        ? forslag.map((f) => ({ ...f, prioritet: valdPrioritet }))
        : forslag;
      laggTillAtgarder(
        [...medPrioritet].sort(efterPrioritet).map((f) => ({
          rubrik: f.rubrik,
          motivering: f.motivering,
          rumId: f.rumId,
          prioritet: f.prioritet,
          insats: f.insats,
          tidsuppskattning: f.tidsuppskattning,
          uppskattadKostnad: f.uppskattadKostnad,
          foljdfraga: f.foljdfraga,
          avsandare: { typ: "person" as const, personId },
        })),
      );
      visaKvitto(forslag.length === 0 ? "Inget att sortera" : tillagdaText(forslag.length));
      onClose();
    } catch (error) {
      if (stangdRef.current) return;
      setFel(error instanceof DumpSorteringError ? error.message : "Något gick fel. Försök igen.");
      setSorterar(false);
    }
  }

  const tom = text.trim().length === 0;

  return (
    <Dialog open onClose={stang} title="Vad behöver göras?">
      <label htmlFor={faltId} className="sr-only">
        Vad behöver göras?
      </label>
      <textarea
        id={faltId}
        value={text}
        onChange={(event) => setText(event.target.value)}
        readOnly={sorterar}
        placeholder="T.ex. byta packning i kranen"
        rows={3}
        className="mt-1 min-h-[96px] w-full resize-none rounded-beslut border-[1.5px] border-kontroll bg-papper p-3.5 text-sm leading-relaxed text-mork placeholder:text-text-svag focus-visible:border-gron focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
      />
      <label
        htmlFor={prioritetsfaltId}
        className="mt-3 mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag"
      >
        Prioritet
      </label>
      <select
        id={prioritetsfaltId}
        value={valdPrioritet}
        onChange={(event) => setValdPrioritet(event.target.value as Prioritet | "")}
        disabled={sorterar}
        className="min-h-[52px] w-full rounded-beslut border border-kontroll bg-papper px-[14px] text-sm text-mork focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
      >
        <option value="">Låt Husplanen välja</option>
        {PRIORITETER.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
      {fel && (
        <p role="alert" className="mt-3 text-[13px] leading-normal text-fara">
          {fel}
        </p>
      )}
      <Beslut
        variant="primar"
        // Inaktiv och blek utan text; under sorteringen inaktiv men fullt läsbar.
        className={`mt-4 min-h-[52px] w-full text-[15px] ${tom ? "opacity-40" : ""}`}
        disabled={tom || sorterar}
        aria-busy={sorterar}
        onClick={laggTill}
      >
        {sorterar ? "Sorterar …" : "Lägg till"}
      </Beslut>
      <button type="button" className="min-h-[44px] w-full text-[13px] text-text-svag" onClick={stang}>
        Avbryt
      </button>
    </Dialog>
  );
}
