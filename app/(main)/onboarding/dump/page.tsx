"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Beslut } from "@/components/ui/Beslut";
import { Stegindikator } from "@/components/onboarding/Stegindikator";
import { useOnboarding } from "@/components/onboarding/OnboardingContext";
import { useSparaHushall } from "@/components/onboarding/useSparaHushall";
import { useTillbaka } from "@/components/nav/AppHistorik";
import { getHus } from "@/lib/data";
import { husetsAlder } from "@/lib/hemStore";
import { arOnboardingKlar } from "@/lib/onboarding";
import { uppskattaAntal } from "@/lib/parseDump";

const CHIPS = ["Kolla dränering", "Serva värmepump", "Byta filter"];

const BOSTADSTYP_LABEL: Record<string, string> = {
  villa: "en villa",
  radhus: "ett radhus",
  lagenhet: "en lägenhet",
};

/**
 * Skärm 3 — onboardingens steg 4. Samma skärm är "+ Lägg till" i Plan när
 * onboardingen redan är klar: då utan steg, med Avbryt i stället för "Jag börjar
 * tomt", och förslagen läggs till i det befintliga hushållet.
 */
export default function OnboardingDumpPage() {
  const router = useRouter();
  const tillbaka = useTillbaka("/plan");
  const sparaHushall = useSparaHushall();
  const { dumptext, setDumptext, husProfil: onboardingensHus } = useOnboarding();
  const [iOnboarding] = useState(() => !arOnboardingKlar());
  const husProfil = iOnboarding ? onboardingensHus : getHus();

  // Samma uppskattning som sorteringens väntrubrik: en per rad, eller per komma/"och"
  // om allt står på en rad (en lång rad som radbryts är fortfarande en rad).
  const antal = uppskattaAntal(dumptext);

  function laggTillChip(chip: string) {
    setDumptext(dumptext.trim().length > 0 ? `${dumptext.replace(/\n+$/, "")}\n${chip}` : chip);
  }

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      {iOnboarding ? (
        <>
          <Stegindikator aktivtSteg={4} className="mb-6" />
          <div className="mb-1.5 text-[10px] font-medium uppercase tracking-[1.5px] text-terra">
            Steg 4 av 4
          </div>
          <h1 className="mb-2 font-fraunces text-[26px] leading-[1.2] text-mork">
            Är det något du
            <br />
            redan vet?
          </h1>
        </>
      ) : (
        <h1 className="mb-2 font-fraunces text-[26px] leading-[1.2] text-mork">
          Vad behöver
          <br />
          göras?
        </h1>
      )}
      <p className="mb-5 text-sm leading-relaxed text-text-svag">
        Skriv av dig. En sak per rad, slarvigt går bra — vi sorterar och frågar om resten sen.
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
          {antal} {antal === 1 ? "sak" : "saker"} · vi hittar rum och ordning åt dig
        </span>
        {/* // DOLD till efter användartest — röstinmatning finns inte än (QA-36).
        <span className="min-h-[44px] py-3 text-[13px] font-medium text-terra">Prata in istället</span>
        */}
      </div>

      <div className="mb-2.5 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
        Vanligt i {BOSTADSTYP_LABEL[husProfil.bostadstyp]} från {husetsAlder(husProfil)}
      </div>
      <div className="mb-6 flex flex-wrap gap-2">
        {CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => laggTillChip(chip)}
            className="min-h-[44px] rounded-pill border-[1.5px] border-ram-stark bg-papper px-3.5 text-[13px] text-text"
          >
            + {chip}
          </button>
        ))}
      </div>

      <div className="mt-auto flex flex-col gap-2">
        <Beslut
          variant="primar"
          className="w-full min-h-[52px] text-[15px]"
          disabled={antal === 0}
          onClick={() => router.push("/onboarding/sortering")}
        >
          Sortera mina {antal} {antal === 1 ? "sak" : "saker"} →
        </Beslut>
        {iOnboarding ? (
          <button
            type="button"
            onClick={() => {
              sparaHushall();
              router.push("/plan");
            }}
            className="min-h-[44px] text-[13px] text-text-svag"
          >
            Jag börjar tomt
          </button>
        ) : (
          <button type="button" onClick={tillbaka} className="min-h-[44px] text-[13px] text-text-svag">
            Avbryt
          </button>
        )}
      </div>
    </main>
  );
}
