"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useOnboarding } from "@/components/onboarding/OnboardingContext";
import { useRumData } from "@/lib/RumDataContext";
import { useSparaHushall } from "@/components/onboarding/useSparaHushall";
import {
  antalSaker as sakerText,
  sorteraDumptext,
  tillagdaText,
  uppskattaAntal,
  DumpSorteringError,
  efterPrioritet,
  type DumpForslag,
  type RumForSortering,
} from "@/lib/parseDump";
import { getAktuellPerson } from "@/lib/data";
import { arOnboardingKlar } from "@/lib/onboarding";
import { visaKvitto } from "@/lib/kvitto";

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

export default function OnboardingSorteringPage() {
  const router = useRouter();
  const { dumptext, rum: wizardRum } = useOnboarding();
  const { rum, laggTillAtgarder } = useRumData();
  const sparaHushall = useSparaHushall();
  // Dumpen finns bara i onboardingen ("Lägg till" i Plan och på Hem är snabbpanelen,
  // components/plan/LaggTill.tsx), men grenen för ett befintligt hushåll finns kvar
  // ifall skärmen nås efteråt. Läses en gång: under onboardingen blir den klar mitt i slutfor.
  const [iOnboarding] = useState(() => !arOnboardingKlar());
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
  // Under onboardingen ersätts hushållet i slutfor, så bara rummen från steg 2 gäller.
  const befintligaRum = iOnboarding ? [] : rum;
  const befintligaRumNamn = new Set(befintligaRum.map((r) => r.namn.toLowerCase()));
  const rumForModellen: RumForSortering[] = [
    ...befintligaRum.map((r) => ({ id: r.id, namn: r.namn })),
    ...wizardRum
      .filter((w) => !befintligaRumNamn.has(w.namn.toLowerCase()))
      .map((w) => ({ id: w.tempId, namn: w.namn })),
  ];

  function slutfor(sorteratForslag: DumpForslag[]) {
    const { idForTempId: riktigtId, personId } = iOnboarding
      ? sparaHushall()
      : { idForTempId: new Map<string, string>(), personId: getAktuellPerson().id };

    if (sorteratForslag.length > 0) {
      laggTillAtgarder(
        sorteratForslag.map((f) => ({
          rubrik: f.rubrik,
          motivering: f.motivering,
          rumId: riktigtId.get(f.rumId) ?? f.rumId,
          prioritet: f.prioritet,
          insats: f.insats,
          tidsuppskattning: f.tidsuppskattning,
          uppskattadKostnad: f.uppskattadKostnad,
          foljdfraga: f.foljdfraga,
          avsandare: { typ: "person" as const, personId },
        })),
      );
    }
    // QA-R8-02: utan förslag är inget "redo" — säg att det inte fanns något att sortera.
    visaKvitto(
      sorteratForslag.length === 0
        ? "Inget att sortera"
        : iOnboarding
          ? `Ditt hus är redo · ${sakerText(sorteratForslag.length)} i planen`
          : tillagdaText(sorteratForslag.length),
    );
    // Onboardingen slutar på Hem, där den viktigaste saken ligger överst.
    router.replace(iOnboarding ? "/" : "/plan?flik=atgarder");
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
          slutfor([...resultat].sort(efterPrioritet));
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
    { klar: stegKlart >= 2, text: `Rum för ${antalTraffar} av ${antalSaker}` },
    { klar: stegKlart >= 3, text: "Sorterat efter hur bråttom det är" },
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
