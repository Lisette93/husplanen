"use client";

import { use, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { foregaendeSokvag, kanGaTillbaka, useTillbaka } from "@/components/nav/AppHistorik";
import { RumFormular } from "@/components/rum/RumFormular";
import { Fack } from "@/components/ui/Fack";
import { Beslut } from "@/components/ui/Beslut";
import { Dialog } from "@/components/ui/Dialog";
import { useRumData, type NyttRumIndata } from "@/lib/RumDataContext";

export default function RedigeraRumPage({ params }: PageProps<"/plan/rum/[rumId]/redigera">) {
  const { rumId } = use(params);
  const router = useRouter();
  const tillbaka = useTillbaka(`/plan/rum/${rumId}`);
  const {
    rum,
    atgarder,
    tidslinjeposter,
    uppdateraRum,
    taBortRum,
    arBorttagetRum,
    flyttaAtgard,
    flyttaAlltFranRum,
  } = useRumData();
  const behallKnappRef = useRef<HTMLButtonElement>(null);

  const rummet = rum.find((r) => r.id === rumId);
  const [varde, setVarde] = useState<NyttRumIndata>(() => ({
    namn: rummet?.namn ?? "",
    typ: rummet?.typ ?? "annat",
    vaning: rummet?.vaning ?? "entreplan",
  }));
  const [visaFlyttaFor, setVisaFlyttaFor] = useState<string | null>(null);
  const [visaFlyttaAllt, setVisaFlyttaAllt] = useState(false);
  const [visaBorttagningsdialog, setVisaBorttagningsdialog] = useState(false);

  // Nyss borttaget: appen är på väg till /plan, visa ingenting under tiden (QA-R3-03).
  if (!rummet && arBorttagetRum(rumId)) return <main className="flex flex-1 flex-col" />;

  if (!rummet) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-2 px-5 text-center">
        <h1 className="text-sm text-text-svag">Rummet hittades inte.</h1>
        <button onClick={() => router.replace("/plan?flik=rum")} className="min-h-[44px] text-sm font-medium text-terra">
          ← Tillbaka
        </button>
      </main>
    );
  }

  const blockerandeAtgarder = atgarder.filter((a) => a.rumId === rumId && a.tillstand !== "klar");
  const antalTidslinjeposter = tidslinjeposter.filter((p) => p.rumId === rumId).length;
  const blockerad = blockerandeAtgarder.length > 0 || antalTidslinjeposter > 0;
  const andraRum = rum.filter((r) => r.id !== rumId);

  function sparaRummet() {
    if (!varde.namn.trim()) return;
    uppdateraRum(rumId, varde);
    // Spara/Avbryt går tillbaka dit man kom ifrån (QA-16) — inte push/replace, som lämnar
    // formuläret eller en dubblett av föregående sida kvar i historiken.
    tillbaka();
  }

  /**
   * Hamna på /plan, fliken Rum, utan att det borttagna rummets sidor ligger kvar
   * i historiken (bakåt skulle annars visa "Rummet hittades inte") och utan att
   * /plan hamnar där två gånger (QA-R3-04). Redigera nås bara från rummets sida:
   * gå ett steg tillbaka dit, och ligger /plan bakom rummets sida, ett steg till.
   * Det steg man landar på ersätts med /plan?flik=rum. Rummet tas bort direkt;
   * sidorna visar ingenting för ett nyss borttaget rum (QA-R3-03).
   */
  function taBortOchGaTillbaka() {
    const tillPlan = () => router.replace("/plan?flik=rum", { scroll: false });
    taBortRum(rumId);
    if (!kanGaTillbaka()) {
      tillPlan();
      return;
    }
    gaTillbakaSedan(() => {
      if (foregaendeSokvag() === "/plan") gaTillbakaSedan(tillPlan);
      else tillPlan();
    });
  }

  function gaTillbakaSedan(sedan: () => void) {
    window.addEventListener("popstate", sedan, { once: true });
    router.back();
  }

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <div className="mb-4.5 flex items-center justify-between">
        <button type="button" onClick={tillbaka} className="min-h-[44px] min-w-[44px] py-3 text-[13px] text-text-svag">
          Avbryt
        </button>
        <h1 className="font-fraunces text-[17px] text-mork">Ändra rum</h1>
        <button onClick={sparaRummet} className="min-h-[44px] min-w-[44px] py-3 text-[13px] font-medium text-terra">
          Spara
        </button>
      </div>

      <RumFormular varde={varde} onAndra={(patch) => setVarde((forra) => ({ ...forra, ...patch }))} />

      <div className="mt-auto pt-6">
        {blockerad ? (
          <div className="rounded-papper border-[1.5px] border-[#E3C6C0] bg-papper p-4">
            <div className="mb-2 text-[10px] font-medium uppercase tracking-[1.5px] text-fara">
              Går inte att ta bort än
            </div>
            <p className="mb-3 text-[13px] leading-normal text-text">
              {rummet.namn} bär{" "}
              <strong className="text-mork">
                {blockerandeAtgarder.length} {blockerandeAtgarder.length === 1 ? "åtgärd" : "åtgärder"}
              </strong>{" "}
              och <strong className="text-mork">{antalTidslinjeposter} poster i Tidslinjen</strong>. Flytta
              åtgärden till ett annat rum först — historiken följer med dit.
            </p>

            {blockerandeAtgarder.map((a) => (
              <div key={a.id} className="mb-2.5">
                <Fack className="mb-0">
                  <span className="flex-1">
                    <span className="block text-[13.5px] font-medium text-mork">{a.rubrik}</span>
                    <span className="block text-xs text-text-svag">{a.prioritet}</span>
                  </span>
                  <button
                    className="min-h-[44px] min-w-[44px] px-2 text-[12.5px] font-medium text-terra"
                    onClick={() => setVisaFlyttaFor(visaFlyttaFor === a.id ? null : a.id)}
                  >
                    Flytta
                  </button>
                </Fack>
                {visaFlyttaFor === a.id && (
                  <select
                    autoFocus
                    aria-label={`Flytta ${a.rubrik} till rum`}
                    className="mt-1.5 min-h-[44px] w-full rounded-beslut border border-kontroll bg-papper px-3 text-sm text-text"
                    defaultValue=""
                    onChange={(event) => {
                      if (event.target.value) {
                        flyttaAtgard(a.id, event.target.value);
                        setVisaFlyttaFor(null);
                      }
                    }}
                  >
                    <option value="" disabled>
                      Flytta till …
                    </option>
                    {andraRum.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.namn}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            ))}

            {visaFlyttaAllt ? (
              <select
                autoFocus
                aria-label="Flytta allt till rum"
                className="min-h-[44px] w-full rounded-beslut border border-kontroll bg-papper px-3 text-sm text-text"
                defaultValue=""
                onChange={(event) => {
                  if (event.target.value) {
                    flyttaAlltFranRum(rumId, event.target.value);
                    setVisaFlyttaAllt(false);
                  }
                }}
              >
                <option value="" disabled>
                  Flytta allt till …
                </option>
                {andraRum.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.namn}
                  </option>
                ))}
              </select>
            ) : (
              <Beslut variant="sekundar" className="w-full" onClick={() => setVisaFlyttaAllt(true)}>
                Flytta allt till ett annat rum
              </Beslut>
            )}
          </div>
        ) : null}

        <button
          disabled={blockerad}
          onClick={() => setVisaBorttagningsdialog(true)}
          className={`mt-2 flex min-h-[44px] w-full items-center justify-center text-[13px] ${
            blockerad ? "text-streckad" : "text-text-svag hover:text-fara"
          }`}
        >
          Ta bort rum
        </button>
      </div>

      <Dialog
        open={visaBorttagningsdialog}
        onClose={() => setVisaBorttagningsdialog(false)}
        title={`Ta bort ${rummet.namn}?`}
        initialFocusRef={behallKnappRef}
      >
        <p className="mb-1.5 text-[13.5px] leading-normal text-text">
          Rummet försvinner ur listan och ur Rum-fliken. Det går inte att ångra.
        </p>
        <p className="mb-4.5 text-[13px] leading-normal text-text-svag">
          Inga åtgärder och inga poster i Tidslinjen är kopplade till det, så inget annat påverkas.
        </p>
        <div className="flex flex-col gap-2">
          <button
            onClick={taBortOchGaTillbaka}
            className="min-h-[48px] rounded-beslut border-[1.5px] border-fara text-[14.5px] font-medium text-fara"
          >
            Ja, ta bort rummet
          </button>
          <Beslut
            ref={behallKnappRef}
            variant="primar"
            className="min-h-[48px] text-[14.5px]"
            onClick={() => setVisaBorttagningsdialog(false)}
          >
            Behåll det
          </Beslut>
        </div>
      </Dialog>
    </main>
  );
}
