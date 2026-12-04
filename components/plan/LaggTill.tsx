"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Beslut } from "@/components/ui/Beslut";
import { getAktuellPerson } from "@/lib/data";
import { visaKvitto } from "@/lib/kvitto";
import { DumpSorteringError, efterPrioritet, sorteraDumptext, tillagdaText, uppskattaAntal } from "@/lib/parseDump";
import { useRumData } from "@/lib/RumDataContext";
import { PRIORITETER } from "@/lib/prioritet";
import type { Kostnadsintervall, Prioritet } from "@/lib/types";

/**
 * "Lägg till" i Plan och på Hem: en knapp som öppnar en snabb panel nerifrån.
 * Det som skrivs sorteras av samma modell som onboardingens dump och hamnar
 * direkt i Plan; panelen stängs när sakerna är tillagda. Dumpsidan finns bara
 * i onboardingen. Under "Mer val" kan prio väljas för alla rader på en gång, och
 * tid och kostnad när det är en enda sak. Det man väljer själv skrivs inte över
 * av modellen; rum och motivering sätter den alltid.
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

const TIDER = ["15 min", "30 min", "1 timme", "2–3 timmar", "En halv dag", "En dag", "En helg"];

const KOSTNADER: { etikett: string; intervall: Kostnadsintervall }[] = [
  { etikett: "Ingen kostnad", intervall: { min: 0, max: 0 } },
  { etikett: "Under 500 kr", intervall: { min: 0, max: 500 } },
  { etikett: "500–2 000 kr", intervall: { min: 500, max: 2000 } },
  { etikett: "2 000–10 000 kr", intervall: { min: 2000, max: 10000 } },
  { etikett: "10 000–50 000 kr", intervall: { min: 10000, max: 50000 } },
  { etikett: "50 000–150 000 kr", intervall: { min: 50000, max: 150000 } },
  { etikett: "150 000–500 000 kr", intervall: { min: 150000, max: 500000 } },
];
/** Värdet för "Eget belopp" i kostnadsvalet: ett belopp, sparat som intervall med min = max. */
const EGET = "eget";

const SELECTKLASS =
  "min-h-[52px] w-full rounded-beslut border border-kontroll bg-papper px-[14px] text-sm text-mork focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2";
const ETIKETTKLASS = "mt-3 mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag";

function Snabbpanel({ onClose }: { onClose: () => void }) {
  const { rum, laggTillAtgarder } = useRumData();
  const faltId = useId();
  const [text, setText] = useState("");
  const prioritetsfaltId = useId();
  // "" = låt modellen välja.
  const [valdPrioritet, setValdPrioritet] = useState<Prioritet | "">("");
  const [merVal, setMerVal] = useState(false);
  const merValId = useId();
  const tidsfaltId = useId();
  const kostnadsfaltId = useId();
  // "" = låt modellen välja; kostnaden som index i KOSTNADER.
  const [valdTid, setValdTid] = useState("");
  const [valdKostnad, setValdKostnad] = useState("");
  const egetFaltId = useId();
  const [egetBelopp, setEgetBelopp] = useState("");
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
      // Tid och kostnad gäller bara när det är en sak — fälten syns då inte annars.
      const tid = enSak ? valdTid : "";
      // Ett tomt eget belopp räknas som "Låt Husplanen uppskatta".
      const eget = Math.round(Number(egetBelopp));
      const kostnad: Kostnadsintervall | undefined = !enSak || valdKostnad === ""
        ? undefined
        : valdKostnad === EGET
          ? egetBelopp.trim() !== "" && Number.isFinite(eget) && eget >= 0
            ? { min: eget, max: eget }
            : undefined
          : KOSTNADER[Number(valdKostnad)].intervall;
      const medPrioritet = forslag.map((f) => ({
        ...f,
        ...(valdPrioritet ? { prioritet: valdPrioritet } : {}),
        ...(tid ? { tidsuppskattning: tid } : {}),
        ...(kostnad ? { uppskattadKostnad: kostnad } : {}),
      }));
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
          // Markeras som egna, så att Bedöm igen inte skriver över dem (QA-R13-04).
          ...(tid ? { egenTid: true } : {}),
          ...(kostnad ? { egenKostnad: true } : {}),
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
  const enSak = uppskattaAntal(text) <= 1;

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
      <button
        type="button"
        aria-expanded={merVal}
        aria-controls={merValId}
        onClick={() => setMerVal((forra) => !forra)}
        className="mt-2 flex min-h-[44px] items-center gap-1.5 text-[13px] font-medium text-terra"
      >
        Mer val <span aria-hidden="true">{merVal ? "▴" : "▾"}</span>
      </button>
      <div id={merValId} hidden={!merVal}>
        <label htmlFor={prioritetsfaltId} className={ETIKETTKLASS}>
          Prio
        </label>
        <select
          id={prioritetsfaltId}
          value={valdPrioritet}
          onChange={(event) => setValdPrioritet(event.target.value as Prioritet | "")}
          disabled={sorterar}
          className={SELECTKLASS}
        >
          <option value="">Låt Husplanen avgöra</option>
          {PRIORITETER.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        {enSak ? (
          <>
            <label htmlFor={tidsfaltId} className={ETIKETTKLASS}>
              Tid
            </label>
            <select
              id={tidsfaltId}
              value={valdTid}
              onChange={(event) => setValdTid(event.target.value)}
              disabled={sorterar}
              className={SELECTKLASS}
            >
              <option value="">Låt Husplanen uppskatta</option>
              {TIDER.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <label htmlFor={kostnadsfaltId} className={ETIKETTKLASS}>
              Kostnad
            </label>
            <select
              id={kostnadsfaltId}
              value={valdKostnad}
              onChange={(event) => setValdKostnad(event.target.value)}
              disabled={sorterar}
              className={SELECTKLASS}
            >
              <option value="">Låt Husplanen uppskatta</option>
              {KOSTNADER.map((k, index) => (
                <option key={k.etikett} value={index}>
                  {k.etikett}
                </option>
              ))}
              <option value={EGET}>Eget belopp</option>
            </select>
            {valdKostnad === EGET && (
              <>
                <label htmlFor={egetFaltId} className={ETIKETTKLASS}>
                  Eget belopp
                </label>
                <div className="flex min-h-[52px] items-center rounded-beslut border border-kontroll bg-papper px-[14px] focus-within:outline focus-within:outline-[3px] focus-within:outline-terra focus-within:outline-offset-2">
                  <input
                    id={egetFaltId}
                    type="number"
                    min={0}
                    inputMode="numeric"
                    placeholder="T.ex. 1200"
                    value={egetBelopp}
                    onChange={(event) => setEgetBelopp(event.target.value)}
                    readOnly={sorterar}
                    className="w-full self-stretch bg-transparent text-sm text-mork placeholder:text-text-svag focus:outline-none"
                  />
                  <span className="shrink-0 text-[13px] text-text-svag">kr</span>
                </div>
              </>
            )}
          </>
        ) : (
          <p className="mt-2 text-xs leading-normal text-text-svag">
            Tid och kostnad kan väljas när det är en sak. Prio gäller alla.
          </p>
        )}
      </div>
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
