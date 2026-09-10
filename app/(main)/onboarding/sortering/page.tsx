"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useOnboarding } from "@/components/onboarding/OnboardingContext";
import { useRumData } from "@/lib/RumDataContext";
import { sorteraDumptext } from "@/lib/dumpStub";
import { getAktuellPerson } from "@/lib/data";

/**
 * Skärm 4 — stegen är tidsstyrda (setTimeout) tills 9.5 kopplar in en riktig
 * modell; texten och aria-live-beteendet är desamma då, bara källan byts.
 */
const STEG_FORDROJNING = [900, 1800, 2700];
const SLUTFORDROJNING = 3200;

export default function OnboardingSorteringPage() {
  const router = useRouter();
  const { dumptext, rum: wizardRum } = useOnboarding();
  const { rum, skapaRum, laggTillForeslagnaAtgarder } = useRumData();
  const [stegKlart, setStegKlart] = useState(0);
  const avbrutenRef = useRef(false);

  const forslag = sorteraDumptext(dumptext, rum);
  const antalRader = forslag.length;
  const antalTraffar = forslag.filter((f) => f.traffatRum).length;

  function slutfor() {
    const befintligaNamn = new Set(rum.map((r) => r.namn.toLowerCase()));
    for (const wizRum of wizardRum) {
      if (!befintligaNamn.has(wizRum.namn.toLowerCase())) {
        befintligaNamn.add(wizRum.namn.toLowerCase());
        skapaRum({ namn: wizRum.namn, typ: wizRum.typ, vaning: wizRum.vaning });
      }
    }

    if (forslag.length > 0) {
      const person = getAktuellPerson();
      laggTillForeslagnaAtgarder(
        forslag.map((f) => ({
          rubrik: f.rubrik,
          motivering: f.motivering,
          rumId: f.rumId,
          prioritet: f.prioritet,
          insats: f.insats,
          tidsuppskattning: f.tidsuppskattning,
          avsandare: { typ: "person" as const, personId: person.id },
        })),
      );
    }
    router.replace("/plan");
  }

  function avbryt() {
    avbrutenRef.current = true;
    router.replace("/onboarding/dump");
  }

  useEffect(() => {
    const timers = [
      setTimeout(() => setStegKlart(1), STEG_FORDROJNING[0]),
      setTimeout(() => setStegKlart(2), STEG_FORDROJNING[1]),
      setTimeout(() => setStegKlart(3), STEG_FORDROJNING[2]),
      setTimeout(() => {
        if (avbrutenRef.current) return;
        slutfor();
      }, SLUTFORDROJNING),
    ];
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const STEG = [
    { klar: stegKlart >= 1, text: `Läst ${antalRader} ${antalRader === 1 ? "rad" : "rader"}` },
    { klar: stegKlart >= 2, text: `Hittat rum för ${antalTraffar} av ${antalRader}` },
    { klar: stegKlart >= 3, text: "Sätter ordning efter årstid" },
  ];

  return (
    <main className="flex flex-1 flex-col justify-center gap-6 bg-gron px-5 py-8">
      <div className="flex flex-col items-center gap-5 text-center">
        <span
          aria-hidden="true"
          className="h-16 w-16 animate-spin rounded-pill border-2 border-gron-ljus"
          style={{ borderTopColor: "#F5EFE4" }}
        />
        <h1 className="font-fraunces text-2xl leading-[1.25] text-bakgrund">
          Vi sorterar dina
          <br />
          {antalRader} {antalRader === 1 ? "sak" : "saker"}.
        </h1>
        <p className="max-w-[15em] text-sm leading-relaxed text-gron-ljus">
          Vi läser texten, gissar rum och lägger dem i en rimlig ordning. Du får bekräfta varje sak
          sen.
        </p>
      </div>

      <div aria-live="polite" className="flex flex-col gap-2">
        {STEG.map((steg) => (
          <div
            key={steg.text}
            className="flex items-center gap-2.5 rounded-beslut px-3.5 py-3 text-[13px]"
            style={{ background: "rgba(245,239,228,.14)" }}
          >
            <span
              aria-hidden="true"
              className={
                steg.klar
                  ? "flex h-5 w-5 shrink-0 items-center justify-center rounded-pill bg-bakgrund text-[11px] text-gron"
                  : "h-5 w-5 shrink-0 rounded-pill border-[1.5px] border-gron-ljus"
              }
            >
              {steg.klar && "✓"}
            </span>
            <span className={steg.klar ? "text-bakgrund" : "text-gron-ljus"}>{steg.text}</span>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={avbryt}
        className="min-h-[44px] text-[13px] text-gron-ljus"
      >
        Avbryt
      </button>
    </main>
  );
}
