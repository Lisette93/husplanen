"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useOnboarding } from "@/components/onboarding/OnboardingContext";
import { useRumData } from "@/lib/RumDataContext";
import { sorteraDumptext, DumpSorteringError, type DumpForslag, type RumForSortering } from "@/lib/parseDump";
import { getAktuellPerson } from "@/lib/data";
import { markeraOnboardingKlar } from "@/lib/onboarding";

/**
 * Skärm 4 — stegen speglar riktiga skeenden i det faktiska anropet
 * (app/api/parse-dump), inte en tidsstyrd animation: steg 1 väntar in
 * själva nätverksanropet, steg 2 och 3 är verkliga lokala kontroller
 * (rumsmatchning respektive sortering) på det riktiga svaret. PACING
 * finns bara så att de två sista, i praktiken ögonblickliga, stegen hinner
 * synas var för sig i stället för att blinka förbi samtidigt.
 */
const PACING = 450;
/** Efter så här lång väntan förklarar skärmen att långa listor tar tid (en dump på 2000 tecken tar ~20 s). */
const LANG_VANTAN_S = 8;

/**
 * Hur många saker texten verkar innehålla innan modellen svarat: en per rad,
 * eller — om allt står på en rad — en per komma/"och". Bara en uppskattning
 * för väntrubriken; det exakta antalet tar över när svaret kommer.
 */
function uppskattaAntal(text: string): number {
  const rader = text.split("\n").map((r) => r.trim()).filter(Boolean);
  if (rader.length !== 1) return rader.length;
  return rader[0].split(/,|;| och /).map((d) => d.trim()).filter(Boolean).length;
}
const PRIORITETSVIKT: Record<DumpForslag["prioritet"], number> = { "Gör snart": 0, "Kan vänta": 1 };

export default function OnboardingSorteringPage() {
  const router = useRouter();
  const { dumptext, rum: wizardRum } = useOnboarding();
  const { rum, skapaRum, laggTillForeslagnaAtgarder } = useRumData();
  const [stegKlart, setStegKlart] = useState(0);
  const [forslag, setForslag] = useState<DumpForslag[] | null>(null);
  const [fel, setFel] = useState<string | null>(null);
  const [sekunder, setSekunder] = useState(0);
  const avbrutenRef = useRef(false);
  const startadRef = useRef(false);

  const antalRader = dumptext
    .split("\n")
    .map((rad) => rad.trim())
    .filter(Boolean).length;
  const antalSaker = forslag ? forslag.length : uppskattaAntal(dumptext);
  const vantarPaSvar = !forslag && !fel;
  const antalTraffar = forslag ? forslag.filter((f) => f.traffatRum).length : 0;

  // QA-14: rummen som valdes i steg 2 skapas först i slutfor, men modellen ska kunna välja
  // dem redan nu — de skickas med sitt tempId och översätts till riktiga id:n i slutfor.
  const befintligaRumNamn = new Set(rum.map((r) => r.namn.toLowerCase()));
  const rumForModellen: RumForSortering[] = [
    ...rum.map((r) => ({ id: r.id, namn: r.namn })),
    ...wizardRum
      .filter((w) => !befintligaRumNamn.has(w.namn.toLowerCase()))
      .map((w) => ({ id: w.tempId, namn: w.namn })),
  ];

  function slutfor(sorteratForslag: DumpForslag[]) {
    const idForNamn = new Map(rum.map((r) => [r.namn.toLowerCase(), r.id]));
    const riktigtId = new Map<string, string>();
    for (const wizRum of wizardRum) {
      const namn = wizRum.namn.toLowerCase();
      if (!idForNamn.has(namn)) {
        idForNamn.set(namn, skapaRum({ namn: wizRum.namn, typ: wizRum.typ, vaning: wizRum.vaning }));
      }
      riktigtId.set(wizRum.tempId, idForNamn.get(namn)!);
    }

    if (sorteratForslag.length > 0) {
      const person = getAktuellPerson();
      laggTillForeslagnaAtgarder(
        sorteratForslag.map((f) => ({
          rubrik: f.rubrik,
          motivering: f.motivering,
          rumId: riktigtId.get(f.rumId) ?? f.rumId,
          prioritet: f.prioritet,
          insats: f.insats,
          tidsuppskattning: f.tidsuppskattning,
          avsandare: { typ: "person" as const, personId: person.id },
        })),
      );
    }
    markeraOnboardingKlar();
    router.replace("/plan");
  }

  /** "Försök igen": nollställ skärmen och sortera på nytt. */
  function startSortering() {
    avbrutenRef.current = false;
    setFel(null);
    setForslag(null);
    setStegKlart(0);
    setSekunder(0);
    sortera();
  }

  /** Själva anropet. Vid första körningen har state redan sina startvärden, så effekten anropar bara den här. */
  function sortera() {
    sorteraDumptext(dumptext, rumForModellen)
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

  const harText = dumptext.trim().length > 0;

  useEffect(() => {
    if (startadRef.current) return;
    startadRef.current = true;
    // QA-35: dumptexten lever bara i OnboardingContext — vid omladdning eller direktinträde
    // finns ingen text att sortera, så skicka tillbaka till dumpen i stället för att anropa AI:n.
    if (!harText) {
      router.replace("/onboarding/dump");
      return;
    }
    sortera();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Räknar sekunder medan anropet pågår, så att väntan syns (QA-15: kan ta ~20 s).
  useEffect(() => {
    if (!vantarPaSvar) return;
    const id = setInterval(() => setSekunder((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [vantarPaSvar]);

  const STEG = [
    { klar: stegKlart >= 1, text: `Läst ${antalRader} ${antalRader === 1 ? "rad" : "rader"}` },
    { klar: stegKlart >= 2, text: `Hittat rum för ${antalTraffar} av ${antalSaker}` },
    { klar: stegKlart >= 3, text: "Sätter ordning efter prioritet" },
  ];

  if (!harText) {
    return <main className="flex flex-1 flex-col bg-gron" aria-busy="true" />;
  }

  return (
    <main className="flex flex-1 flex-col justify-center gap-6 bg-gron px-5 py-8">
      {fel ? (
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="font-fraunces text-2xl leading-[1.25] text-bakgrund">
            Det gick inte att sortera texten.
          </h1>
          <p className="text-sm leading-relaxed text-gron-ljus">{fel}</p>
          <div className="flex w-full flex-col gap-2 pt-2">
            {/* QA-24: en grön Beslut-knapp försvann mot den gröna ytan — ljus knapp med grön text här. */}
            <button
              type="button"
              onClick={startSortering}
              className="inline-flex min-h-[52px] w-full items-center justify-center rounded-beslut bg-bakgrund px-4 text-sm font-medium text-gron focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-bakgrund focus-visible:outline-offset-2"
            >
              Försök igen
            </button>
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
              className="h-16 w-16 motion-safe:animate-spin rounded-pill border-2 border-gron-ljus"
              style={{ borderTopColor: "#F5EFE4" }}
            />
            <h1 className="font-fraunces text-2xl leading-[1.25] text-bakgrund">
              Sorterar {antalSaker} {antalSaker === 1 ? "sak" : "saker"} …
            </h1>
            <p className="max-w-[15em] text-sm leading-relaxed text-gron-ljus">
              Vi läser texten, gissar rum och lägger dem i en rimlig ordning. Du får bekräfta varje
              sak sen.
            </p>
          </div>

          {/* Indikator för väntan på svaret: rörlig stapel (statisk vid reducerad rörelse) och
              sekundräknare, så att det syns att något händer även när steg 1 tar ~20 s. */}
          {vantarPaSvar && (
            <div className="flex flex-col gap-2">
              <div
                role="progressbar"
                aria-label="Sorterar"
                aria-valuetext={`Pågår, ${sekunder} sekunder`}
                className="h-1.5 w-full overflow-hidden rounded-pill"
                style={{ background: "rgba(245,239,228,.18)" }}
              >
                <div className="h-full w-2/5 rounded-pill bg-bakgrund motion-safe:animate-[sortera-glid_1.6s_ease-in-out_infinite]" />
              </div>
              <div className="flex justify-between text-xs text-gron-ljus">
                <span aria-hidden="true">{sekunder} s</span>
                {sekunder >= LANG_VANTAN_S && <span role="status">Långa listor tar upp till en halv minut.</span>}
              </div>
            </div>
          )}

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
