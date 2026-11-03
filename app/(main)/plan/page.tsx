"use client";

import { use, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AtgarderFlik } from "./AtgarderFlik";
import { RumFlik } from "./RumFlik";
import { useRumData } from "@/lib/RumDataContext";
import { fliktangenter } from "@/lib/fliktangenter";

type Flik = "atgarder" | "rum";

/**
 * Fliken står i adressen (/plan?flik=rum), så att bakåt från ett rum landar på
 * Rum-fliken och att Ta bort rum kan skicka hit med fliken vald (QA-R3-04).
 *
 * Sidan läser searchParams och renderas därför per anrop, med rätt flik redan i
 * serverns HTML vid direktinträde och omladdning (QA-R3b-02; som statisk sida
 * blev den en tom Suspense-fallback tills JS laddats). Under körning styr
 * useSearchParams: den följer routerns aktuella adress även vid bakåt, där
 * Next.js återanvänder sidan med searchParams från första hämtningen.
 * Flikbyte skriver adressen med history.replaceState — samma steg i
 * historiken, och ingen ny sidhämtning som router.replace skulle ge.
 */
export default function PlanPage({ searchParams }: PageProps<"/plan">) {
  use(searchParams);
  const flik: Flik = useSearchParams().get("flik") === "rum" ? "rum" : "atgarder";
  const setFlik = (ny: Flik) =>
    window.history.replaceState(null, "", ny === "rum" ? "/plan?flik=rum" : "/plan");
  const { atgarder, avslutaBorttagning } = useRumData();
  // Ta bort rum är framme här; rummets sidor säger nu att rummet är borttaget (QA-R3b-01).
  useEffect(() => avslutaBorttagning(), [avslutaBorttagning]);
  const antalForeslagna = atgarder.filter((a) => a.tillstand === "foreslagen").length;

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      {/* QA-30: sidans h1 för skärmläsare; den synliga rubriken ligger i flikens h2. */}
      <h1 className="sr-only">Plan</h1>
      <header className="mb-4 flex items-center justify-between">
        <span className="font-fraunces text-sm text-text">Husplanen</span>
        {flik === "atgarder" ? (
          <Link href="/onboarding/dump" className="min-h-[44px] py-3 text-[13px] font-medium text-terra">
            + Lägg till
          </Link>
        ) : (
          <Link href="/plan/rum/ny" className="min-h-[44px] py-3 text-[13px] font-medium text-terra">
            + Lägg till rum
          </Link>
        )}
      </header>

      <div
        role="tablist"
        aria-label="Plan"
        onKeyDown={fliktangenter<Flik>(["atgarder", "rum"], flik, setFlik, (f) => `flik-${f}`)}
        className="mb-5 flex gap-6 border-b border-ram-stark"
      >
        <button
          id="flik-atgarder"
          role="tab"
          onClick={() => setFlik("atgarder")}
          aria-selected={flik === "atgarder"}
          tabIndex={flik === "atgarder" ? 0 : -1}
          aria-controls="panel-atgarder"
          className={`flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 pb-2.5 text-[15px] ${
            flik === "atgarder"
              ? "border-b-2 border-terra font-medium text-mork"
              : "text-text-svag"
          }`}
        >
          Åtgärder
          {antalForeslagna > 0 && (
            <span className="flex min-h-[18px] min-w-[18px] items-center justify-center rounded-pill bg-terra px-1 text-[11px] font-bold text-papper">
              {antalForeslagna}
            </span>
          )}
        </button>
        <button
          id="flik-rum"
          role="tab"
          onClick={() => setFlik("rum")}
          aria-selected={flik === "rum"}
          tabIndex={flik === "rum" ? 0 : -1}
          aria-controls="panel-rum"
          className={`flex min-h-[44px] min-w-[44px] items-center justify-center pb-2.5 text-[15px] ${
            flik === "rum" ? "border-b-2 border-terra font-medium text-mork" : "text-text-svag"
          }`}
        >
          Rum
        </button>
      </div>

      {flik === "atgarder" ? (
        <div role="tabpanel" id="panel-atgarder" aria-labelledby="flik-atgarder" className="flex flex-1 flex-col">
          <AtgarderFlik />
        </div>
      ) : (
        <div role="tabpanel" id="panel-rum" aria-labelledby="flik-rum" className="flex flex-1 flex-col">
          <RumFlik />
        </div>
      )}
    </main>
  );
}
