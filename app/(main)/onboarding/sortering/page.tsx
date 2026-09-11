"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Beslut } from "@/components/ui/Beslut";
import { useOnboarding } from "@/components/onboarding/OnboardingContext";
import { useRumData } from "@/lib/RumDataContext";
import { sorteraDumptext, DumpSorteringError, type DumpForslag } from "@/lib/parseDump";
import { getAktuellPerson } from "@/lib/data";

/**
 * Skärm 4 — stegen speglar riktiga skeenden i det faktiska anropet
 * (app/api/parse-dump), inte en tidsstyrd animation: steg 1 väntar in
 * själva nätverksanropet, steg 2 och 3 är verkliga lokala kontroller
 * (rumsmatchning respektive sortering) på det riktiga svaret. PACING
 * finns bara så att de två sista, i praktiken ögonblickliga, stegen hinner
 * synas var för sig i stället för att blinka förbi samtidigt.
 */
const PACING = 450;
const PRIORITETSVIKT: Record<DumpForslag["prioritet"], number> = { "Gör snart": 0, "Kan vänta": 1 };

export default function OnboardingSorteringPage() {
  const router = useRouter();
  const { dumptext, rum: wizardRum } = useOnboarding();
  const { rum, skapaRum, laggTillForeslagnaAtgarder } = useRumData();
  const [stegKlart, setStegKlart] = useState(0);
  const [forslag, setForslag] = useState<DumpForslag[] | null>(null);
  const [fel, setFel] = useState<string | null>(null);
  const avbrutenRef = useRef(false);
  const startadRef = useRef(false);

  const antalRader = dumptext
    .split("\n")
    .map((rad) => rad.trim())
    .filter(Boolean).length;
  const antalSaker = forslag ? forslag.length : antalRader;
  const antalTraffar = forslag ? forslag.filter((f) => f.traffatRum).length : 0;

  function slutfor(sorteratForslag: DumpForslag[]) {
    const befintligaNamn = new Set(rum.map((r) => r.namn.toLowerCase()));
    for (const wizRum of wizardRum) {
      if (!befintligaNamn.has(wizRum.namn.toLowerCase())) {
        befintligaNamn.add(wizRum.namn.toLowerCase());
        skapaRum({ namn: wizRum.namn, typ: wizRum.typ, vaning: wizRum.vaning });
      }
    }

    if (sorteratForslag.length > 0) {
      const person = getAktuellPerson();
      laggTillForeslagnaAtgarder(
        sorteratForslag.map((f) => ({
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

  function startSortering() {
    avbrutenRef.current = false;
    setFel(null);
    setForslag(null);
    setStegKlart(0);

    sorteraDumptext(dumptext, rum)
      .then((resultat) => {
        if (avbrutenRef.current) return;
        setForslag(resultat);
        setStegKlart(1);
        setTimeout(() => !avbrutenRef.current && setStegKlart(2), PACING);
        setTimeout(() => !avbrutenRef.current && setStegKlart(3), PACING * 2);
        setTimeout(() => {
          if (avbrutenRef.current) return;
          const sorterat = [...resultat].sort(
            (a, b) => PRIORITETSVIKT[a.prioritet] - PRIORITETSVIKT[b.prioritet],
          );
          slutfor(sorterat);
        }, PACING * 3);
      })
      .catch((error: unknown) => {
        if (avbrutenRef.current) return;
        setFel(error instanceof DumpSorteringError ? error.message : "Något gick fel. Försök igen.");
      });
  }

  function avbryt() {
    avbrutenRef.current = true;
    router.replace("/onboarding/dump");
  }

  useEffect(() => {
    if (startadRef.current) return;
    startadRef.current = true;
    startSortering();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const STEG = [
    { klar: stegKlart >= 1, text: `Läst ${antalRader} ${antalRader === 1 ? "rad" : "rader"}` },
    { klar: stegKlart >= 2, text: `Hittat rum för ${antalTraffar} av ${antalSaker}` },
    { klar: stegKlart >= 3, text: "Sätter ordning efter prioritet" },
  ];

  return (
    <main className="flex flex-1 flex-col justify-center gap-6 bg-gron px-5 py-8">
      {fel ? (
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="font-fraunces text-2xl leading-[1.25] text-bakgrund">
            Det gick inte att sortera texten.
          </h1>
          <p className="text-sm leading-relaxed text-gron-ljus">{fel}</p>
          <div className="flex w-full flex-col gap-2 pt-2">
            <Beslut variant="primar" className="w-full min-h-[52px]" onClick={startSortering}>
              Försök igen
            </Beslut>
            <button
              type="button"
              onClick={() => router.replace("/onboarding/dump")}
              className="min-h-[44px] text-[13px] text-gron-ljus"
            >
              Tillbaka
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-col items-center gap-5 text-center">
            <span
              aria-hidden="true"
              className="h-16 w-16 animate-spin rounded-pill border-2 border-gron-ljus"
              style={{ borderTopColor: "#F5EFE4" }}
            />
            <h1 className="font-fraunces text-2xl leading-[1.25] text-bakgrund">
              Vi sorterar dina
              <br />
              {antalSaker} {antalSaker === 1 ? "sak" : "saker"}.
            </h1>
            <p className="max-w-[15em] text-sm leading-relaxed text-gron-ljus">
              Vi läser texten, gissar rum och lägger dem i en rimlig ordning. Du får bekräfta varje
              sak sen.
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

          <button type="button" onClick={avbryt} className="min-h-[44px] text-[13px] text-gron-ljus">
            Avbryt
          </button>
        </>
      )}
    </main>
  );
}
