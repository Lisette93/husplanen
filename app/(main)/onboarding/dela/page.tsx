"use client";

import { useRouter } from "next/navigation";
import { Beslut } from "@/components/ui/Beslut";
import { Stegindikator } from "@/components/onboarding/Stegindikator";
import { useOnboarding, type Delning } from "@/components/onboarding/OnboardingContext";
import { cn } from "@/lib/cn";

const ALTERNATIV: { value: Delning; titel: string; beskrivning: string }[] = [
  { value: "ensam", titel: "Bara jag", beskrivning: "Ingen tilldelning, inga notiser till någon annan." },
  {
    value: "flera",
    titel: "Vi är flera",
    beskrivning: "Ni delar planen. Alla kan lägga till, ändra och bocka av, och ni ser vem som gör vad.",
  },
];

export default function OnboardingDelaPage() {
  const router = useRouter();
  const { delning, setDelning } = useOnboarding();

  function gaVidare() {
    router.push("/onboarding/dump");
  }

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <Stegindikator aktivtSteg={3} className="mb-[18px]" />
      <div className="mb-1.5 text-[10px] font-medium uppercase tracking-[1.5px] text-terra">
        Steg 3 av 4
      </div>
      <h1 className="mb-2 font-fraunces text-[26px] leading-[1.2] text-mork">
        Bor ni
        <br />
        flera här?
      </h1>
      <p className="mb-5 text-sm leading-relaxed text-text-svag">
        Det avgör om planen är din egen eller något ni håller ihop.
      </p>

      <fieldset className="mb-1">
        <legend className="sr-only">Bor ni flera här?</legend>
        <div className="flex flex-col gap-2">
          {ALTERNATIV.map((alt) => {
            const vald = delning === alt.value;
            return (
              <label
                key={alt.value}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-papper bg-papper p-4",
                  "has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-terra has-[:focus-visible]:outline-offset-2",
                  vald ? "border-[1.5px] border-gron" : "border border-ram",
                )}
              >
                <input
                  type="radio"
                  name="delning"
                  checked={vald}
                  onChange={() => setDelning(alt.value)}
                  className="sr-only"
                />
                <span
                  className={cn(
                    "mt-0.5 flex min-h-[22px] min-w-[22px] shrink-0 items-center justify-center rounded-pill text-[11px] text-bakgrund",
                    vald ? "border-[1.5px] border-gron bg-gron" : "border-[1.5px] border-kontroll",
                  )}
                >
                  {vald && "✓"}
                </span>
                <span>
                  <span className="mb-0.5 block text-[15px] font-medium text-mork">{alt.titel}</span>
                  <span className="block text-[12.5px] leading-normal text-text-svag">
                    {alt.beskrivning}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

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
          className="w-full min-h-[52px] text-[15px]"
          disabled={delning === null}
          onClick={gaVidare}
        >
          Nästa
        </Beslut>
        {delning === null && <p className="text-xs text-text-svag">Välj ett av alternativen</p>}
      </div>
    </main>
  );
}
