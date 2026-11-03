"use client";

import { use, useRef, useState } from "react";
import Link from "next/link";
import { Fack } from "@/components/ui/Fack";
import { Papper } from "@/components/ui/Papper";
import { Rost } from "@/components/ui/Rost";
import {
  getRumsfaktaForRum,
  faktaArForGammal,
  getPerson,
  getAktuellPerson,
  formateraTidslinjedatum,
} from "@/lib/data";
import { useRumData } from "@/lib/RumDataContext";
import { useTillbaka } from "@/components/nav/AppHistorik";
import { fliktangenter } from "@/lib/fliktangenter";

const FLIKAR = ["atgarder", "historik", "fakta"] as const;
type Flik = (typeof FLIKAR)[number];

function FaktaRad({ fakta }: { fakta: ReturnType<typeof getRumsfaktaForRum>[number] }) {
  const gammal = faktaArForGammal(fakta);
  const varde = fakta.kand && fakta.kallaEllerAr ? `${fakta.varde} · ${fakta.kallaEllerAr}` : fakta.varde;

  return (
    <Fack variant={fakta.kand ? "solid" : "streckad"} className="mb-1 items-center py-2.5">
      <span className="flex-1">
        <span className="block text-xs text-text-svag">{fakta.nyckel}</span>
        <span className={`block text-sm font-medium ${gammal ? "text-varning" : "text-mork"}`}>
          {varde}
          {/* QA-25: inte bara färg — texten säger varför raden sticker ut. */}
          {gammal && <span className="font-normal"> · äldre än 5 år</span>}
        </span>
      </span>
      {fakta.garantidatum && (
        <span className="rounded-pill border-[1.5px] border-gron px-[10px] py-[4px] text-[11.5px] text-gron">
          Garanti till {fakta.garantidatum}
        </span>
      )}
      {/* // DOLD till efter användartest — ifyllning av fakta finns inte än (QA-36).
      {!fakta.kand && (
        <span className="text-xs font-medium text-terra">Fyll i</span>
      )}
      */}
    </Fack>
  );
}

export default function RumsdetaljPage({ params }: PageProps<"/plan/rum/[rumId]">) {
  const { rumId } = use(params);
  const tillbaka = useTillbaka("/plan?flik=rum");
  const { rum, atgarder, tidslinjeposter, laggTillBekraftadAtgard, arBorttagetRum } = useRumData();
  const [flik, setFlik] = useState<Flik>("fakta");
  // Sätts vid klicket och nollställs när länken fått fokus — fokus flyttas en gång, inte varje gång Fakta visas.
  const flyttaFokusTillLanken = useRef(false);

  const rummet = rum.find((r) => r.id === rumId);

  // Nyss borttaget: appen är på väg till /plan, visa ingenting under tiden (QA-R3-03).
  if (!rummet && arBorttagetRum(rumId)) return <main className="flex flex-1 flex-col" />;

  if (!rummet) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-2 px-5 text-center">
        <h1 className="text-sm text-text-svag">Rummet hittades inte.</h1>
        <button onClick={tillbaka} className="min-h-[44px] text-sm font-medium text-terra">
          ← Tillbaka
        </button>
      </main>
    );
  }

  const oppnaAtgarder = atgarder.filter((a) => a.rumId === rumId && a.tillstand !== "klar");
  const rumsposter = tidslinjeposter
    .filter((p) => p.rumId === rumId)
    .sort((a, b) => (a.datum < b.datum ? 1 : -1));
  const faktalista = getRumsfaktaForRum(rumId);
  const gammalFakta = faktalista.find((f) => faktaArForGammal(f));
  const gammalFaktaRubrik = gammalFakta ? `Se över ${gammalFakta.nyckel.toLocaleLowerCase("sv-SE")}` : "";
  // Finns åtgärden redan (öppen, i samma rum) visas återkopplingen i stället för knappen — inga dubbletter.
  const tillagdAtgard = oppnaAtgarder.find((a) => a.rubrik === gammalFaktaRubrik);

  function laggTillFaktaSomAtgard() {
    if (!gammalFakta) return;
    laggTillBekraftadAtgard({
      rubrik: gammalFaktaRubrik,
      motivering: `${gammalFakta.nyckel}: ${gammalFakta.varde}. Uppgiften är äldre än fem år — värd en titt innan nästa säsong.`,
      rumId,
      prioritet: "Kan vänta",
      insats: "Liten insats",
      tidsuppskattning: "1 timme",
      avsandare: { typ: "person", personId: getAktuellPerson().id },
    });
    flyttaFokusTillLanken.current = true;
  }

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <div className="mb-4.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={tillbaka}
            aria-label="Tillbaka"
            className="flex h-11 w-11 -ml-2.5 items-center justify-center text-lg text-text"
          >
            ←
          </button>
          <h1 className="font-fraunces text-[22px] text-mork">{rummet.namn}</h1>
        </div>
        <Link
          href={`/plan/rum/${rummet.id}/redigera`}
          className="min-h-[44px] min-w-[44px] py-3 text-center text-[13px] font-medium text-terra"
        >
          Ändra
        </Link>
      </div>

      <div
        role="tablist"
        aria-label={rummet.namn}
        onKeyDown={fliktangenter(FLIKAR, flik, setFlik, (f) => `flik-rum-${f}`)}
        className="mb-5 flex gap-5 border-b border-ram-stark"
      >
        <button
          id="flik-rum-atgarder"
          role="tab"
          aria-selected={flik === "atgarder"}
          tabIndex={flik === "atgarder" ? 0 : -1}
          aria-controls="panel-rum-atgarder"
          onClick={() => setFlik("atgarder")}
          className={`flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 pb-2.5 text-sm ${
            flik === "atgarder" ? "border-b-2 border-terra font-medium text-mork" : "text-text-svag"
          }`}
        >
          Åtgärder <span className="text-[11px]">{oppnaAtgarder.length}</span>
        </button>
        <button
          id="flik-rum-historik"
          role="tab"
          aria-selected={flik === "historik"}
          tabIndex={flik === "historik" ? 0 : -1}
          aria-controls="panel-rum-historik"
          onClick={() => setFlik("historik")}
          className={`min-h-[44px] min-w-[44px] pb-2.5 text-sm ${
            flik === "historik" ? "border-b-2 border-terra font-medium text-mork" : "text-text-svag"
          }`}
        >
          Historik
        </button>
        <button
          id="flik-rum-fakta"
          role="tab"
          aria-selected={flik === "fakta"}
          tabIndex={flik === "fakta" ? 0 : -1}
          aria-controls="panel-rum-fakta"
          onClick={() => setFlik("fakta")}
          className={`min-h-[44px] min-w-[44px] pb-2.5 text-sm ${
            flik === "fakta" ? "border-b-2 border-terra font-medium text-mork" : "text-text-svag"
          }`}
        >
          Fakta
        </button>
      </div>

      {flik === "atgarder" && (
        <div role="tabpanel" id="panel-rum-atgarder" aria-labelledby="flik-rum-atgarder">
          {oppnaAtgarder.length === 0 ? (
            <p className="text-sm text-text-svag">Inget planerat för {rummet.namn.toLowerCase()} just nu.</p>
          ) : (
            <div className="flex flex-col gap-1">
              {oppnaAtgarder.map((a) => (
                <Link key={a.id} href={`/plan/${a.id}`} className="block">
                  <Fack>
                    <span className="flex-1">
                      <span className="block text-sm font-medium text-mork">{a.rubrik}</span>
                      <span className="block text-xs text-text-svag">{a.prioritet}</span>
                    </span>
                  </Fack>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {flik === "historik" && (
        <div role="tabpanel" id="panel-rum-historik" aria-labelledby="flik-rum-historik" className="flex flex-col">
          {rumsposter.length === 0 ? (
            <p className="mb-4 text-sm text-text-svag">Inget noterat för {rummet.namn.toLowerCase()} än.</p>
          ) : (
            <div className="mb-4 flex flex-col gap-3">
              {rumsposter.map((post) =>
                post.typ === "handelse" ? (
                  <Fack key={post.id} className="flex-col items-start gap-0 py-3">
                    <div className="mb-0.5 text-[11px] text-text-svag">
                      {formateraTidslinjedatum(post.datum)}
                    </div>
                    <div className="text-sm font-medium text-mork">{post.rubrik}</div>
                    <div className="mt-1 text-xs text-text-svag">
                      Ingen kostnad · noterat av {getPerson(post.noteradAvPersonId)?.namn ?? "någon"}
                    </div>
                  </Fack>
                ) : (
                  <Papper key={post.id}>
                    <div className="mb-1 text-[11px] text-text-svag">{formateraTidslinjedatum(post.datum)}</div>
                    <div className="mb-1 font-fraunces text-[17px] text-mork">{post.rubrik}</div>
                    {(post.kostnad !== null || post.leverantor) && (
                      <div className="flex items-baseline gap-2">
                        {post.kostnad !== null && (
                          <span className="text-base font-medium text-mork">
                            {post.kostnad.toLocaleString("sv-SE")} kr
                          </span>
                        )}
                        {post.leverantor && <span className="text-xs text-text-svag">{post.leverantor}</span>}
                      </div>
                    )}
                  </Papper>
                ),
              )}
            </div>
          )}
          <Link
            href={`/tidslinje/ny?rum=${rummet.id}`}
            className="flex min-h-[44px] items-center justify-center rounded-beslut border-[1.5px] border-streckad px-4 text-sm text-text"
          >
            + Lägg till post
          </Link>
        </div>
      )}

      {flik === "fakta" && (
        <div role="tabpanel" id="panel-rum-fakta" aria-labelledby="flik-rum-fakta" className="flex flex-col">
          {faktalista.length === 0 ? (
            <p className="mb-4 text-sm text-text-svag">Inga fakta registrerade än.</p>
          ) : (
            <div className="mb-5 flex flex-col">
              {faktalista.map((fakta) => (
                <FaktaRad key={fakta.id} fakta={fakta} />
              ))}
            </div>
          )}

          {gammalFakta && (
            <Rost className="mb-4">
              <div className="mb-2 text-[10px] font-medium uppercase tracking-[1.5px] text-streckad">
                Husplanen noterar
              </div>
              <p className="mb-3 text-[13px] leading-normal text-gron-ljus">
                {gammalFakta.nyckel} är den enda uppgiften som är äldre än fem år. Värd en titt innan
                nästa säsong.
              </p>
              {tillagdAtgard ? (
                <Link
                  // Knappen ersätts av länken — flytta fokus hit så tangentbord och skärmläsare inte tappas.
                  ref={(el) => {
                    if (el && flyttaFokusTillLanken.current) {
                      flyttaFokusTillLanken.current = false;
                      el.focus();
                    }
                  }}
                  href={`/plan/${tillagdAtgard.id}`}
                  className="inline-flex min-h-[44px] items-center rounded-beslut border-[1.5px] border-kontroll px-4 text-[13.5px] text-[#E4D8C4]"
                >
                  Tillagd i Plan →
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={laggTillFaktaSomAtgard}
                  className="min-h-[44px] rounded-beslut border-[1.5px] border-kontroll px-4 text-[13.5px] text-[#E4D8C4]"
                >
                  Lägg till som åtgärd
                </button>
              )}
            </Rost>
          )}
        </div>
      )}
    </main>
  );
}
