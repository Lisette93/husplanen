"use client";

import { Suspense, useId, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useTillbaka } from "@/components/nav/AppHistorik";
import { Beslut } from "@/components/ui/Beslut";
import { getAktuellPerson } from "@/lib/data";
import { useRumData } from "@/lib/RumDataContext";
import { visaKvitto } from "@/lib/kvitto";

type Posttyp = "atgard" | "handelse";

/**
 * useSearchParams kräver en Suspense-gräns vid statisk prerendering,
 * annars misslyckas produktionsbygget (Next.js-varningen
 * "missing-suspense-with-csr-bailout").
 */
export default function NyTidslinjepostPage() {
  return (
    <Suspense fallback={<main className="flex flex-1 flex-col px-5 pt-6 pb-4" />}>
      <NyTidslinjepostFormular />
    </Suspense>
  );
}

function NyTidslinjepostFormular() {
  const sokparametrar = useSearchParams();
  const { rum, laggTillTidslinjepost } = useRumData();
  const forvaldRum = sokparametrar.get("rum");
  const tillbaka = useTillbaka(forvaldRum ? `/plan/rum/${forvaldRum}` : "/tidslinje");
  const faltId = useId();

  const [typ, setTyp] = useState<Posttyp>("atgard");
  const [rubrik, setRubrik] = useState("");
  const [manad, setManad] = useState("");
  const [rumId, setRumId] = useState(forvaldRum && rum.some((r) => r.id === forvaldRum) ? forvaldRum : rum[0]?.id ?? "");
  const [kostnad, setKostnad] = useState("");
  const [garantiAktiv, setGarantiAktiv] = useState(false);
  const [garantiAr, setGarantiAr] = useState("");
  const [kvitto, setKvitto] = useState(false);
  const [foto, setFoto] = useState(false);

  // QA-40: en post måste höra till ett rum — utan rum går den inte att spara.
  const giltigt = rubrik.trim().length > 0 && rumId !== "";

  function sparaPosten() {
    if (!giltigt) return;
    const datum = manad || new Date().toISOString().slice(0, 7);

    if (typ === "handelse") {
      laggTillTidslinjepost({
        typ: "handelse",
        datum,
        rumId,
        rubrik: rubrik.trim(),
        noteradAvPersonId: getAktuellPerson().id,
      });
    } else {
      laggTillTidslinjepost({
        typ: "atgard",
        datum,
        rumId,
        rubrik: rubrik.trim(),
        kostnad: kostnad ? Number(kostnad) : null,
        leverantor: null,
        garantidatum: garantiAktiv && garantiAr ? garantiAr : null,
        kvitto,
        foton: foto ? 1 : 0,
        utforarePersonId: null,
        kalla: "manuell",
      });
    }
    visaKvitto("Sparat i Tidslinjen");
    // Spara/Avbryt går tillbaka dit man kom ifrån (QA-16) — inte push/replace, som lämnar
    // formuläret eller en dubblett av föregående sida kvar i historiken.
    tillbaka();
  }

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <div className="mb-4.5 flex items-center justify-between">
        <button type="button" onClick={tillbaka} className="min-h-[44px] min-w-[44px] py-3 text-[13px] text-text-svag">
          Avbryt
        </button>
        <h1 className="font-fraunces text-[17px] text-mork">Ny post</h1>
        <button
          onClick={sparaPosten}
          disabled={!giltigt}
          className={`min-h-[44px] min-w-[44px] py-3 text-[13px] font-medium ${giltigt ? "text-terra" : "text-streckad"}`}
        >
          Spara
        </button>
      </div>

      <fieldset className="mb-5">
        <legend className="mb-2.5 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
          Vad är det för post?
        </legend>
        <div className="flex flex-col gap-2">
          {(
            [
              { value: "atgard", titel: "Något ni gjorde", beskrivning: "" },
              { value: "handelse", titel: "Något som hände huset", beskrivning: "T.ex. en storm eller en vattenläcka." },
            ] as const
          ).map((alt) => {
            const vald = typ === alt.value;
            return (
              <label
                key={alt.value}
                className={`flex items-start gap-3 rounded-beslut bg-papper p-[14px] ${
                  vald ? "border-[1.5px] border-gron" : "border border-ram"
                }`}
              >
                <input
                  type="radio"
                  name="posttyp"
                  className="peer sr-only"
                  checked={vald}
                  onChange={() => setTyp(alt.value)}
                />
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-pill text-[10px] text-bakgrund ${
                    vald ? "border-[1.5px] border-gron bg-gron" : "border-[1.5px] border-kontroll"
                  }`}
                >
                  {vald && "✓"}
                </span>
                <span>
                  <span className="block text-[14.5px] font-medium text-mork">{alt.titel}</span>
                  {alt.beskrivning && (
                    <span className="mt-0.5 block text-xs leading-normal text-text-svag">
                      {alt.beskrivning}
                    </span>
                  )}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <label htmlFor={`${faltId}-rubrik`} className="mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
        Vad hände?
      </label>
      <input
        id={`${faltId}-rubrik`}
        type="text"
        value={rubrik}
        onChange={(event) => setRubrik(event.target.value)}
        className="mb-3.5 min-h-[52px] w-full rounded-beslut border border-kontroll bg-papper px-[14px] text-[15px] text-mork focus-visible:border-gron focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
      />

      {/* Bredvid varandra när det får plats, annars under varandra (smal skärm, stor text). */}
      <div className="mb-1.5 flex flex-wrap gap-2">
        <div className="min-w-[9rem] flex-1">
          <label htmlFor={`${faltId}-nar`} className="mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
            När
          </label>
          <input
            id={`${faltId}-nar`}
            type="month"
            value={manad}
            onChange={(event) => setManad(event.target.value)}
            className="min-h-[52px] w-full rounded-beslut border border-kontroll bg-papper px-[14px] text-sm text-mork"
          />
        </div>
        <div className="min-w-[9rem] flex-1">
          {rum.length === 0 ? (
            <div aria-hidden="true" className="mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
              Rum
            </div>
          ) : (
            <label htmlFor={`${faltId}-rum`} className="mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
              Rum
            </label>
          )}
          {rum.length === 0 ? (
            <Link
              href="/plan/rum/ny"
              className="flex min-h-[52px] w-full items-center rounded-beslut border-[1.5px] border-dashed border-streckad bg-papper px-[14px] text-sm text-terra"
            >
              Lägg till ett rum först
            </Link>
          ) : (
            <select
              id={`${faltId}-rum`}
              value={rumId}
              onChange={(event) => setRumId(event.target.value)}
              className="min-h-[52px] w-full rounded-beslut border border-kontroll bg-papper px-[14px] text-sm text-mork"
            >
              {rum.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.namn}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>
      <p className="mb-3.5 text-xs text-text-svag">Månad räcker.</p>

      {typ === "atgard" && (
        <>
          <div className="mb-2 flex gap-2">
            <div className="flex-1">
              <label htmlFor={`${faltId}-kostnad`} className="mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
                Kostnad
              </label>
              <div className="flex min-h-[52px] items-center justify-between rounded-beslut border border-kontroll bg-papper px-[14px] focus-within:outline focus-within:outline-[3px] focus-within:outline-terra focus-within:outline-offset-2">
                <input
                  id={`${faltId}-kostnad`}
                  type="number"
                  min={0}
                  inputMode="numeric"
                  placeholder="0"
                  value={kostnad}
                  onChange={(event) => setKostnad(event.target.value)}
                  className="w-full self-stretch bg-transparent text-sm text-mork placeholder:text-text-svag focus:outline-none"
                />
                <span className="shrink-0 text-xs text-text-svag">kr</span>
              </div>
            </div>
            <div className="flex-1">
              {/* Etiketten kopplas bara till fältet; knappen bär ett eget namn tills fältet visas. */}
              {garantiAktiv ? (
                <label htmlFor={`${faltId}-garanti`} className="mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
                  Garanti till
                </label>
              ) : (
                <div aria-hidden="true" className="mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
                  Garanti till
                </div>
              )}
              {garantiAktiv ? (
                <input
                  id={`${faltId}-garanti`}
                  type="text"
                  inputMode="numeric"
                  autoFocus
                  placeholder="År"
                  value={garantiAr}
                  onChange={(event) => setGarantiAr(event.target.value)}
                  className="min-h-[52px] w-full rounded-beslut border-[1.5px] border-gron bg-papper px-[14px] text-sm text-mork"
                />
              ) : (
                <button
                  onClick={() => setGarantiAktiv(true)}
                  aria-label="Lägg till garanti"
                  className="flex min-h-[52px] w-full items-center rounded-beslut border-[1.5px] border-dashed border-streckad bg-papper px-[14px] text-sm text-terra"
                >
                  Lägg till
                </button>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setKvitto((forra) => !forra)}
              className={`min-h-[44px] flex-1 rounded-pill border-[1.5px] border-dashed text-[13px] font-medium ${
                kvitto ? "border-gron text-gron" : "border-streckad text-terra"
              }`}
            >
              {kvitto ? "✓ Kvitto" : "+ Kvitto"}
            </button>
            <button
              onClick={() => setFoto((forra) => !forra)}
              className={`min-h-[44px] flex-1 rounded-pill border-[1.5px] border-dashed text-[13px] font-medium ${
                foto ? "border-gron text-gron" : "border-streckad text-terra"
              }`}
            >
              {foto ? "✓ Foto" : "+ Foto"}
            </button>
          </div>
        </>
      )}

      <div className="mt-auto pt-6">
        <Beslut variant="primar" className="w-full min-h-[52px] text-[15px]" disabled={!giltigt} onClick={sparaPosten}>
          Spara i Tidslinjen
        </Beslut>
      </div>
    </main>
  );
}
