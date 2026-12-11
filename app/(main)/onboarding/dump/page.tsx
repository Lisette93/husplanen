"use client";

import { useEffect, useId } from "react";
import { useRouter } from "next/navigation";
import { Beslut } from "@/components/ui/Beslut";
import { Stegindikator } from "@/components/onboarding/Stegindikator";
import { useOnboarding } from "@/components/onboarding/OnboardingContext";
import { useSparaHushall } from "@/components/onboarding/useSparaHushall";
import { husetsAlder } from "@/lib/hemStore";
import { uppskattaAntal } from "@/lib/parseDump";
import { dumpChips } from "@/lib/dumpChips";
import { useTillbaka } from "@/components/nav/AppHistorik";
import { arOnboardingKlar } from "@/lib/onboarding";

const BOSTADSTYP_LABEL: Record<string, string> = {
  villa: "en villa",
  radhus: "ett radhus",
  lagenhet: "en lägenhet",
};

/**
 * Skärm 3 — onboardingens steg 4. Finns bara i onboardingen: "Lägg till" i Plan
 * och på Hem är snabbpanelen (components/plan/LaggTill.tsx).
 */
export default function OnboardingDumpPage() {
  const router = useRouter();
  const sparaHushall = useSparaHushall();
  const { dumptext, setDumptext, husProfil, rum } = useOnboarding();
  // Texten ligger i OnboardingContext (onboardingens layout) och finns kvar vid tillbaka.
  const tillbaka = useTillbaka("/onboarding/dela");
  // Utan rum från steg 2 (omladdning, direktinträde, bakåt) går det varken att sortera eller
  // hoppa över. Finns redan ett hushåll (onboardingen klar, t.ex. bakåt från Hem) går det till
  // Hem, så att ingen ersätter sitt hushåll av misstag (QA-R20-02); annars till steg 2.
  // Den som aktivt går igenom stegen igen skapar fortfarande ett eget, nytt hushåll.
  const saknarRum = rum.length === 0;
  useEffect(() => {
    if (saknarRum) router.replace(arOnboardingKlar() ? "/" : "/onboarding/rum");
  }, [saknarRum, router]);

  // Samma uppskattning som sorteringens väntrubrik: en per rad, eller per komma/"och"
  // om allt står på en rad (en lång rad som radbryts är fortfarande en rad).
  const antal = uppskattaAntal(dumptext);
  const tipsId = useId();

  function laggTillChip(chip: string) {
    setDumptext(dumptext.trim().length > 0 ? `${dumptext.replace(/\n+$/, "")}\n${chip}` : chip);
  }

  if (saknarRum) return <main className="flex flex-1 flex-col" />;

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <button type="button" onClick={tillbaka} className="-mt-3 mb-1 min-h-[44px] self-start py-3 text-sm text-text-svag">
        ← Tillbaka
      </button>
      <Stegindikator aktivtSteg={4} className="mb-6" />
      <div className="mb-1.5 text-[10px] font-medium uppercase tracking-[1.5px] text-terra">
        Steg 4 av 4
      </div>
      <h1 className="mb-2 font-fraunces text-[26px] leading-[1.2] text-mork">
        Vad behöver göras i huset?
      </h1>
      <p className="mb-5 text-sm leading-relaxed text-text-svag">
        Skriv allt du kommer på, en sak per rad – kort räcker. Husplanen sorterar åt dig, och sedan kan
        du lägga till detaljer som prio, kostnad och hur illa det är.
      </p>

      <label htmlFor="dumptext" className="sr-only">
        Vad behöver göras?
      </label>
      <textarea
        id="dumptext"
        value={dumptext}
        onChange={(event) => setDumptext(event.target.value)}
        placeholder={"T.ex.\ntaket läcker vid skorsten\ndiskmaskinen läcker\nmåla staketet nån gång"}
        rows={6}
        className="mb-3 min-h-[168px] w-full resize-none rounded-beslut border-[1.5px] border-kontroll bg-papper p-3.5 text-sm leading-relaxed text-mork placeholder:text-text-svag focus-visible:border-gron focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
      />

      <div className="mb-5 flex items-center gap-2">
        <span className="flex-1 text-xs text-text-svag">
          {antal} {antal === 1 ? "sak" : "saker"}
        </span>
        {/* // DOLD till efter användartest — röstinmatning finns inte än (QA-36).
        <span className="min-h-[44px] py-3 text-[13px] font-medium text-terra">Prata in istället</span>
        */}
      </div>

      <div className="mb-2.5 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
        Vanligt i {BOSTADSTYP_LABEL[husProfil.bostadstyp]}
        {husetsAlder(husProfil) && ` från ${husetsAlder(husProfil)}`}
      </div>
      <div className="mb-6 flex flex-wrap gap-2">
        {dumpChips(husProfil).map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => laggTillChip(chip)}
            className="min-h-[44px] rounded-pill border-[1.5px] border-kontroll bg-papper px-3.5 text-[13px] text-text outline-offset-2 outline-terra focus-visible:outline-[3px]"
          >
            + {chip}
          </button>
        ))}
      </div>

      <div className="mt-auto flex flex-col gap-2">
        <Beslut
          variant="primar"
          className="w-full min-h-[52px] text-[15px] aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
          // aria-disabled i stället för disabled (som Nästa i steg 3): knappen går att nå med
          // tangentbord och skärmläsare, som hör tipset nedan, men gör inget förrän det finns text.
          aria-disabled={antal === 0}
          aria-describedby={antal === 0 ? tipsId : undefined}
          onClick={() => antal > 0 && router.push("/onboarding/sortering")}
        >
          Sortera mina {antal} {antal === 1 ? "sak" : "saker"} <span aria-hidden="true">→</span>
        </Beslut>
        {antal === 0 && (
          <p id={tipsId} className="text-center text-xs text-text-svag">
            Skriv minst en sak
          </p>
        )}
        <button
          type="button"
          onClick={() => {
            sparaHushall();
            router.replace("/onboarding/redo");
          }}
          className="min-h-[44px] text-[13px] text-text-svag"
        >
          Hoppa över
        </button>
      </div>
    </main>
  );
}
