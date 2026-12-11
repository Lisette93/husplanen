"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Beslut } from "@/components/ui/Beslut";
import { Stegindikator } from "@/components/onboarding/Stegindikator";
import { RumTypIkon } from "@/components/icons/RumTypIkon";
import { getHus, getPersoner, uppraknaNamn } from "@/lib/data";
import { husetsAlder } from "@/lib/hemStore";
import { useRumData } from "@/lib/RumDataContext";
import { antalSaker } from "@/lib/parseDump";
import { arOnboardingKlar } from "@/lib/onboarding";

const BOSTADSTYP_TEXT = { villa: "Din villa", radhus: "Ditt radhus", lagenhet: "Din lägenhet" } as const;

/**
 * Onboardingens avslut, efter sorteringen eller "Hoppa över". Hushållet är redan
 * sparat — skärmen sammanfattar bara det som sparades (hus, rum, hushåll) och
 * leder till Hem. ?antal= är hur många saker sorteringen lade i planen.
 * useSearchParams kräver en Suspense-gräns vid statisk prerendering.
 */
export default function OnboardingRedoPage() {
  return (
    <Suspense fallback={<main className="flex flex-1 flex-col px-5 pt-6 pb-4" />}>
      <Redo />
    </Suspense>
  );
}

function Redo() {
  const router = useRouter();
  const sokParametrar = useSearchParams();
  const { rum } = useRumData();
  const hus = getHus();
  const personer = getPersoner();
  const antalParameter = sokParametrar.get("antal");
  const antalIPlanen = antalParameter === null ? null : Number(antalParameter);

  // Direktinträde utan avslutad onboarding: börja om från början.
  useEffect(() => {
    if (!arOnboardingKlar()) router.replace("/onboarding");
  }, [router]);

  const alder = husetsAlder(hus);
  const sammanfattning = `${BOSTADSTYP_TEXT[hus.bostadstyp]}${alder ? ` från ${alder}` : ""}, zon ${hus.klimatzon}, ${rum.length} rum.`;

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <Stegindikator aktivtSteg={5} className="mb-[18px]" />

      <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
        <div className="mb-6 flex h-[88px] w-[88px] items-center justify-center rounded-papper bg-gron">
          <RedoHus />
        </div>
        <h1 className="mb-3 font-fraunces text-[26px] leading-[1.2] text-mork">Ditt hus är redo.</h1>
        <p className="mb-5 max-w-[280px] text-sm leading-relaxed text-text-svag">{sammanfattning}</p>

        <ul aria-label="Dina rum" className="mb-5 flex flex-wrap justify-center gap-1.5">
          {rum.map((r) => (
            <li
              key={r.id}
              className="flex min-h-[32px] items-center gap-1.5 rounded-pill border border-ram bg-papper py-1 pl-2 pr-3 text-[12.5px] text-text"
            >
              <RumTypIkon typ={r.typ} namn={r.namn} size={18} />
              {r.namn}
            </li>
          ))}
        </ul>

        {(personer.length > 1 || antalIPlanen !== null) && (
          <div className="mb-5 flex flex-col items-center gap-1 text-[13px] text-text">
            {personer.length > 1 && <p>Ni är {uppraknaNamn(personer.map((p) => p.namn))}.</p>}
            {antalIPlanen !== null && (
              <p>{antalIPlanen === 0 ? "Det fanns inget att sortera i texten." : `${antalSaker(antalIPlanen)} ligger i planen.`}</p>
            )}
          </div>
        )}

        <p className="text-xs text-text-svag">Du kan alltid ändra rummen under Plan.</p>
      </div>

      <Beslut
        variant="primar"
        className="w-full min-h-[52px] text-[15px]"
        onClick={() => router.replace("/")}
      >
        Kom igång <span aria-hidden="true">→</span>
      </Beslut>
    </main>
  );
}

/** Huset från välkomstskärmen, förenklat, i ljusa toner på den gröna plattan. Dekorativt. */
function RedoHus() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" width="48" height="48">
      <path d="M6 22 L24 8 L42 22 Z" fill="#C4673A" />
      <rect x="32" y="10" width="4" height="8" fill="#C4673A" />
      <rect x="10" y="21" width="28" height="19" rx="1.5" fill="#F5EFE4" />
      <rect x="14" y="25" width="7" height="6" rx="1" fill="#B7D2BC" />
      <rect x="25" y="28" width="7" height="12" rx="1" fill="#3A5A40" />
      <ellipse cx="24" cy="41" rx="18" ry="1.6" fill="#B7D2BC" />
    </svg>
  );
}
