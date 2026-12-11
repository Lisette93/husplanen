"use client";

import { useState } from "react";
import { useTillbaka } from "@/components/nav/AppHistorik";
import { Beslut } from "@/components/ui/Beslut";
import { RumFormular } from "@/components/rum/RumFormular";
import { useRumData, type NyttRumIndata } from "@/lib/RumDataContext";

export default function NyttRumPage() {
  const tillbaka = useTillbaka("/plan?flik=rum");
  const { skapaRum } = useRumData();
  const [varde, setVarde] = useState<NyttRumIndata>({
    namn: "",
    typ: "annat",
    vaning: "entreplan",
  });

  function sparaRummet() {
    if (!varde.namn.trim()) return;
    skapaRum(varde);
    // Spara/Avbryt går tillbaka dit man kom ifrån (QA-16) — inte push/replace, som lämnar
    // formuläret eller en dubblett av föregående sida kvar i historiken.
    tillbaka();
  }

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <div className="mb-3 flex items-center justify-between">
        <button type="button" onClick={tillbaka} className="min-h-[44px] min-w-[44px] py-3 text-left text-[13px] text-text-svag">
          ← Avbryt
        </button>
        <button
          onClick={sparaRummet}
          disabled={!varde.namn.trim()}
          className={`min-h-[44px] min-w-[44px] py-3 text-[13px] font-medium ${
            varde.namn.trim() ? "text-terra" : "text-streckad"
          }`}
        >
          Spara
        </button>
      </div>
      <h1 className="mb-1.5 font-fraunces text-[26px] leading-[1.2] text-mork">Nytt rum</h1>
      <p className="mb-6 text-sm leading-relaxed text-text-svag">
        Lägg till ett rum så du kan planera och samla åtgärder för det.
      </p>

      <RumFormular varde={varde} onAndra={(patch) => setVarde((forra) => ({ ...forra, ...patch }))} />

      <div className="mt-auto pt-5">
        <Beslut
          variant="primar"
          onClick={sparaRummet}
          disabled={!varde.namn.trim()}
          className="w-full min-h-[52px] text-[15px] disabled:opacity-40"
        >
          Lägg till rum
        </Beslut>
      </div>
    </main>
  );
}
