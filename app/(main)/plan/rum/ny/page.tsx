"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Beslut } from "@/components/ui/Beslut";
import { RumFormular } from "@/components/rum/RumFormular";
import { useRumData, type NyttRumIndata } from "@/lib/RumDataContext";

export default function NyttRumPage() {
  const router = useRouter();
  const { skapaRum } = useRumData();
  const [varde, setVarde] = useState<NyttRumIndata>({
    namn: "",
    typ: "annat",
    vaning: "entreplan",
  });

  function sparaRummet() {
    if (!varde.namn.trim()) return;
    skapaRum(varde);
    router.push("/plan");
  }

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <div className="mb-4.5 flex items-center justify-between">
        <Link href="/plan" className="min-h-[44px] py-3 text-[13px] text-text-svag">
          Avbryt
        </Link>
        <span className="font-fraunces text-[17px] text-mork">Nytt rum</span>
        <button
          onClick={sparaRummet}
          disabled={!varde.namn.trim()}
          className={`min-h-[44px] py-3 text-[13px] font-medium ${
            varde.namn.trim() ? "text-terra" : "text-streckad"
          }`}
        >
          Spara
        </button>
      </div>

      <RumFormular varde={varde} onAndra={(patch) => setVarde((forra) => ({ ...forra, ...patch }))} />

      <div className="mt-auto pt-5">
        <Beslut
          variant="primar"
          onClick={sparaRummet}
          disabled={!varde.namn.trim()}
          className="w-full min-h-[52px] text-[15px] disabled:opacity-40"
        >
          Lägg till rummet
        </Beslut>
      </div>
    </main>
  );
}
