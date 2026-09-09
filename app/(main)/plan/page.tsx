"use client";

import { useState } from "react";
import { AtgarderFlik } from "./AtgarderFlik";
import { getOppnaAtgarder } from "@/lib/data";

export default function PlanPage() {
  const [flik, setFlik] = useState<"atgarder" | "rum">("atgarder");
  const antalForeslagna = getOppnaAtgarder().filter((a) => a.tillstand === "foreslagen").length;

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <header className="mb-5 flex items-center justify-between">
        <h1 className="font-fraunces text-xl text-mork">Husplanen</h1>
        <button className="min-h-[44px] text-sm font-medium text-terra">+ Lägg till</button>
      </header>

      <div role="tablist" className="mb-5 flex gap-6 border-b border-ram-stark">
        <button
          role="tab"
          onClick={() => setFlik("atgarder")}
          aria-selected={flik === "atgarder"}
          className={`flex min-h-[44px] items-center gap-1.5 pb-2.5 text-[15px] ${
            flik === "atgarder"
              ? "border-b-2 border-terra font-medium text-mork"
              : "text-text-svag"
          }`}
        >
          Åtgärder
          {antalForeslagna > 0 && (
            <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-pill bg-terra px-1 text-[11px] font-bold text-papper">
              {antalForeslagna}
            </span>
          )}
        </button>
        <button
          role="tab"
          onClick={() => setFlik("rum")}
          aria-selected={flik === "rum"}
          className={`flex min-h-[44px] items-center pb-2.5 text-[15px] ${
            flik === "rum" ? "border-b-2 border-terra font-medium text-mork" : "text-text-svag"
          }`}
        >
          Rum
        </button>
      </div>

      {flik === "atgarder" ? (
        <AtgarderFlik />
      ) : (
        <p className="text-sm text-text-svag">Rum-fliken kommer i Steg 6.</p>
      )}
    </main>
  );
}
