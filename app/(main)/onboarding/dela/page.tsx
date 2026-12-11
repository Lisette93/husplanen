"use client";

import { useId } from "react";
import { useRouter } from "next/navigation";
import { Beslut } from "@/components/ui/Beslut";
import { TextField } from "@/components/ui/TextField";
import { Stegindikator } from "@/components/onboarding/Stegindikator";
import { useOnboarding, type Delning } from "@/components/onboarding/OnboardingContext";
import { Papper } from "@/components/ui/Papper";
import { EnPersonIkon, FleraPersonerIkon } from "@/components/icons/VinjettIkoner";
import { cn } from "@/lib/cn";

const ALTERNATIV: { value: Delning; titel: string; Ikon: typeof EnPersonIkon }[] = [
  { value: "ensam", titel: "Bara jag", Ikon: EnPersonIkon },
  { value: "flera", titel: "Vi är flera", Ikon: FleraPersonerIkon },
];

export default function OnboardingDelaPage() {
  const router = useRouter();
  const { delning, setDelning, namn, setNamn, andraNamn, setAndraNamn } = useOnboarding();
  const kanGaVidare = delning !== null && namn.trim().length > 0;
  const tipsId = useId();

  function andraNamnPa(index: number, varde: string) {
    setAndraNamn(andraNamn.map((n, i) => (i === index ? varde : n)));
  }

  function gaVidare() {
    // aria-disabled i stället för disabled: knappen går att nå med tangentbord och skärmläsare,
    // som då hör vad som saknas (tipset under knappen), men klicket gör inget förrän det är ifyllt.
    if (!kanGaVidare) return;
    router.push("/onboarding/dump");
  }

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <Stegindikator aktivtSteg={3} className="mb-[18px]" />
      <div className="mb-1.5 text-[10px] font-medium uppercase tracking-[1.5px] text-terra">
        Steg 3 av 4
      </div>
      <h1 className="mb-2 font-fraunces text-[26px] leading-[1.2] text-mork">
        Bor ni flera här?
      </h1>
      <p className="mb-5 text-sm leading-relaxed text-text-svag">
        De flesta hushåll planerar tillsammans. Ni delar planen och ser vem som gör vad.
      </p>
      <fieldset className="mb-1">
        <legend className="sr-only">Bor ni flera här?</legend>
        <div className="grid grid-cols-2 gap-2">
          {ALTERNATIV.map((alt) => {
            const vald = delning === alt.value;
            return (
              <label
                key={alt.value}
                className={cn(
                  "flex min-h-[96px] cursor-pointer flex-col items-center justify-center gap-2 rounded-beslut border-[1.5px] px-2 py-4 text-center text-[14px]",
                  "has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-terra has-[:focus-visible]:outline-offset-2",
                  vald ? "border-gron bg-gron font-medium text-bakgrund" : "border-kontroll bg-papper text-mork",
                )}
              >
                <input
                  type="radio"
                  name="delning"
                  checked={vald}
                  onChange={() => setDelning(alt.value)}
                  className="sr-only"
                />
                <alt.Ikon size={30} className={vald ? "text-bakgrund" : "text-mork"} />
                {alt.titel}
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Namnen: testpersonen blir den som använder appen (i stället för fixturens Karl), och
          vid "Vi är flera" blir de andra medlemmar i Hushåll och går att tilldela. Riktig
          inbjudan kräver en backend — de andra får inget konto, bara ett namn i planen. */}
      {delning !== null && (
        <Papper className="mt-4 flex flex-col gap-4 py-4">
          <TextField
            label="Vad heter du?"
            value={namn}
            onChange={(event) => setNamn(event.target.value)}
            autoComplete="given-name"
          />
          {delning === "flera" && (
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
                Vem mer bor här?
              </legend>
              {andraNamn.map((n, index) => (
                <input
                  key={index}
                  value={n}
                  onChange={(event) => andraNamnPa(index, event.target.value)}
                  aria-label={`Namn ${index + 1}`}
                  placeholder="Namn"
                  className="min-h-[52px] rounded-beslut border border-kontroll bg-papper px-[14px] text-[15px] text-mork placeholder:text-text-svag focus-visible:border-gron focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
                />
              ))}
              <button
                type="button"
                onClick={() => setAndraNamn([...andraNamn, ""])}
                className="min-h-[44px] self-start text-[13px] font-medium text-terra"
              >
                + Lägg till en till
              </button>
              <p className="text-xs text-text-svag">
                Bjud in dem för att fördela uppgifter och få en gemensam överblick över allt som ska göras i huset.
              </p>
            </fieldset>
          )}
        </Papper>
      )}

      {/* // DOLD till efter användartest — delning fungerar inte utan backend (QA-08, QA-09).
          Lägg tillbaka importerna av Papper och getHus och "const hus = getHus()" när rutan visas igen.
      {delning === "flera" && (
        <Papper className="mt-3">
          <div className="mb-2 text-[10px] font-medium uppercase tracking-[1.5px] text-terra">
            Husets delningskod
          </div>
          <div className="mb-1.5 font-fraunces text-2xl tracking-[2px] text-mork">
            {hus.delningskod}
          </div>
          <p className="mb-3.5 text-[12.5px] leading-normal text-text-svag">
            Den som har koden kommer in i ert hus. Den går att byta senare.
          </p>
          <button className="min-h-[44px] w-full rounded-beslut border-[1.5px] border-streckad text-sm text-text">
            Dela länk
          </button>
        </Papper>
      )}
      */}
      {/* // DOLD till efter användartest — utan delningskoden finns inget att hoppa över (QA-09).
      {delning === "flera" && (
        <button
          type="button"
          onClick={gaVidare}
          className="min-h-[44px] w-full text-[13px] font-medium text-terra"
        >
          Hoppa över, bjud in senare
        </button>
      )}
      */}

      <div className="mt-auto flex flex-col items-center gap-1.5 pt-4">
        <Beslut
          variant="primar"
          className="w-full min-h-[52px] text-[15px] aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
          aria-disabled={!kanGaVidare}
          aria-describedby={kanGaVidare ? undefined : tipsId}
          onClick={gaVidare}
        >
          Nästa <span aria-hidden="true">→</span>
        </Beslut>
        {delning === null && <p id={tipsId} className="text-xs text-text-svag">Välj ett av alternativen</p>}
        {delning !== null && !namn.trim() && <p id={tipsId} className="text-xs text-text-svag">Skriv ditt namn</p>}
      </div>
    </main>
  );
}
