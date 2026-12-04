"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Papper } from "@/components/ui/Papper";
import { Fack } from "@/components/ui/Fack";
import { Avatar } from "@/components/ui/Avatar";
import {
  getPerson,
  getAktuellPerson,
  beraknaSummaSpenderat,
  beraknaAktivaGarantier,
  formateraTidslinjedatum,
} from "@/lib/data";
import { useRumData } from "@/lib/RumDataContext";
import type { Rum, Tidslinjepost } from "@/lib/types";

/**
 * Sökbar historik (CLAUDE.md): varje ord i frågan ska träffa titel, rum, år,
 * leverantör, ett dokumentnamn eller en bilaga — "tak 2019" hittar takbytet,
 * "kvitto" alla poster med kvitto, "foto" alla med foton.
 */
function matcharSokning(post: Tidslinjepost, ord: string[], allaRum: Rum[]): boolean {
  if (ord.length === 0) return true;
  const rumNamn = allaRum.find((r) => r.id === post.rumId)?.namn ?? "";
  const dokument = post.typ === "atgard" ? (post.dokument ?? []) : [];
  // Poster skapade med "+ Kvitto"/"+ Foto" har inget filnamn men ska ändå hittas på orden.
  const bilagor =
    post.typ === "atgard" ? [post.kvitto && "kvitto", post.foton > 0 && "foto foton"].filter(Boolean) : [];
  const leverantor = post.typ === "atgard" ? (post.leverantor ?? "") : "";
  const text = [post.rubrik, rumNamn, post.datum.slice(0, 4), leverantor, ...dokument, ...bilagor]
    .join(" ")
    .toLocaleLowerCase("sv-SE");
  return ord.every((o) => text.includes(o));
}

/** rum kommer från RumDataContext, så omdöpta och nya rum visas som de heter nu — samma som sökningen. */
function TidslinjepostRad({ post, rum }: { post: Tidslinjepost; rum?: Rum }) {

  if (post.typ === "handelse") {
    const noterare = getPerson(post.noteradAvPersonId);
    return (
      <Fack className="mb-3 flex-col items-start gap-0 py-3">
        <div className="mb-0.5 text-[11px] text-text-svag">
          {formateraTidslinjedatum(post.datum)} · {rum?.namn}
        </div>
        <div className="text-sm font-medium text-mork">{post.rubrik}</div>
        <div className="mt-1 text-xs text-text-svag">
          Ingen kostnad · noterat av {noterare?.namn ?? "någon"}
        </div>
      </Fack>
    );
  }

  // Utföraren är leverantören när en sådan finns ("Uppsala Takservice gjorde den"); annars
  // den i hushållet som markerade klart. Leverantören står därför bara i utförarraden.
  const person = post.utforarePersonId ? getPerson(post.utforarePersonId) : undefined;
  const utforare = post.leverantor
    ? { namn: post.leverantor, initial: post.leverantor.charAt(0).toUpperCase(), farg: "#7A5E4C" }
    : person
      ? { namn: person.namn, initial: person.initial, farg: person.avatarfarg }
      : undefined;

  return (
    <Papper className="mb-3">
      <div className="mb-1 text-[11px] text-text-svag">
        {formateraTidslinjedatum(post.datum)} · {rum?.namn}
      </div>
      <div className="mb-2 font-fraunces text-[17px] text-mork">{post.rubrik}</div>
      {post.kostnad !== null && (
        <div className="mb-2.5 text-[18px] font-medium text-mork">{post.kostnad.toLocaleString("sv-SE")} kr</div>
      )}
      {(post.garantidatum || post.kvitto || post.foton > 0 || (post.dokument?.length ?? 0) > 0) && (
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {post.garantidatum && (
            <span className="rounded-pill border-[1.5px] border-gron px-[10px] py-[4px] text-[11.5px] text-gron">
              Garanti till {post.garantidatum}
            </span>
          )}
          {post.dokument?.map((namn) => (
            <span key={namn} className="rounded-pill bg-ram-ljus px-[10px] py-[4px] text-[11.5px] text-text">
              {namn}
            </span>
          ))}
          {((post.kvitto && !post.dokument?.length) || post.foton > 0) && (
            <span className="rounded-pill bg-ram-ljus px-[10px] py-[4px] text-[11.5px] text-text">
              {[post.kvitto && !post.dokument?.length && "Kvitto", post.foton > 0 && `${post.foton} foton`]
                .filter(Boolean)
                .join(" · ")}
            </span>
          )}
        </div>
      )}
      {utforare && (
        <div className="flex items-center gap-2 border-t border-ram-ljus pt-2.5">
          <Avatar initial={utforare.initial} farg={utforare.farg} />
          <span className="text-xs text-text-svag">{utforare.namn} gjorde den</span>
        </div>
      )}
    </Papper>
  );
}

export default function TidslinjePage() {
  const { tidslinjeposter, rum } = useRumData();
  const sokfaltId = useId();
  const [sokning, setSokning] = useState("");
  // QA-R18-01: kommatecken skiljer också orden, som i platshållaren "tak, 2019".
  const sokord = sokning.toLocaleLowerCase("sv-SE").split(/[\s,]+/).filter(Boolean);
  const viewer = getAktuellPerson();
  // Räknas på hela historiken (inte sökträffarna) och innevarande år.
  const iAr = new Date().getFullYear();
  const summa = beraknaSummaSpenderat(tidslinjeposter, iAr);
  const antalGarantier = beraknaAktivaGarantier(tidslinjeposter, iAr).length;

  const sorterade = tidslinjeposter
    .filter((post) => matcharSokning(post, sokord, rum))
    .sort((a, b) => (a.datum < b.datum ? 1 : -1));
  const arGrupper = new Map<string, Tidslinjepost[]>();
  for (const post of sorterade) {
    const ar = post.datum.slice(0, 4);
    if (!arGrupper.has(ar)) arGrupper.set(ar, []);
    arGrupper.get(ar)!.push(post);
  }

  return (
    <main className="relative flex flex-1 flex-col px-5 pt-6 pb-4">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-fraunces text-[15px] text-mork">Husplanen</span>
        {/* QA-09: avataren leder till Hushåll; 44px tryckyta runt 36px-cirkeln. */}
        <Link href="/hushall" aria-label="Hushåll" className="-m-1 flex h-11 w-11 items-center justify-center rounded-pill">
          <Avatar initial={viewer.initial} farg={viewer.avatarfarg} storlek={36} />
        </Link>
      </div>
      <h1 className="mb-4 font-fraunces text-[25px] leading-tight text-mork">
        Vad ni har gjort med huset.
      </h1>

      <Papper className="mb-5">
        <div className="flex gap-5">
          <div>
            <div className="font-fraunces text-2xl text-mork">{summa.toLocaleString("sv-SE")} kr</div>
            <div className="text-xs text-text-svag">Lagt på huset i år</div>
          </div>
          <div>
            <div className="font-fraunces text-2xl text-mork">{antalGarantier}</div>
            <div className="text-xs text-text-svag">garantier löper</div>
          </div>
        </div>
        {/* // DOLD till efter användartest — PDF-exporten finns inte än (QA-37).
        <button className="mt-3.5 min-h-[44px] w-full rounded-beslut border-[1.5px] border-streckad text-[13.5px] text-text">
          Spara som PDF till mäklaren
        </button>
        */}
      </Papper>

      {/* QA-40: utan poster finns inget att söka i — visa vad som fyller historiken i stället. */}
      {tidslinjeposter.length === 0 ? (
        <div className="mb-5 rounded-beslut border-[1.5px] border-dashed border-streckad p-[14px]">
          <p className="mb-1 text-sm font-medium text-mork">Inget i historiken än.</p>
          <p className="text-[13px] leading-normal text-text-svag">
            Det ni markerar klart hamnar här.
          </p>
        </div>
      ) : (
        <>
          <label htmlFor={sokfaltId} className="mb-1.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
            Sök i historiken
          </label>
          <input
            id={sokfaltId}
            type="search"
            value={sokning}
            onChange={(event) => setSokning(event.target.value)}
            placeholder="T.ex. tak, 2019 eller kvitto"
            className="mb-5 min-h-[48px] w-full rounded-beslut border border-kontroll bg-papper px-[14px] text-[15px] text-mork placeholder:text-text-svag focus-visible:border-gron focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
          />

          {/* Live-regionen står kvar i DOM:en så skärmläsare hör när antalet ändras. */}
          <p role="status" className={sokord.length > 0 ? "mb-3 text-[13px] text-text-svag" : "sr-only"}>
            {sokord.length === 0
              ? ""
              : sorterade.length === 0
                ? `Inget i historiken matchar ”${sokning.trim()}”.`
                : `${sorterade.length} ${sorterade.length === 1 ? "post" : "poster"} matchar.`}
          </p>
        </>
      )}

      {[...arGrupper.entries()].map(([ar, poster]) => (
        <div key={ar}>
          <div className="mb-2.5 text-[10px] font-medium uppercase tracking-[1.5px] text-text-svag">
            {ar}
          </div>
          {poster.map((post, index) => (
            <div key={post.id} className="flex gap-3">
              <div className="flex flex-col items-center pt-1.5">
                <span
                  className={
                    post.typ === "atgard"
                      ? "h-[10px] w-[10px] shrink-0 rounded-pill bg-gron"
                      : "h-[10px] w-[10px] shrink-0 rounded-pill border-[1.5px] border-streckad bg-bakgrund"
                  }
                />
                {index < poster.length - 1 && (
                  <span className="mt-1 w-px flex-1 bg-ram-stark" />
                )}
              </div>
              <div className="flex-1">
                <TidslinjepostRad post={post} rum={rum.find((r) => r.id === post.rumId)} />
              </div>
            </div>
          ))}
        </div>
      ))}

      <Link
        href="/tidslinje/ny"
        aria-label="Lägg till manuellt"
        className="fixed bottom-24 right-[max(1.25rem,calc((100vw-390px)/2+1.25rem))] z-10 flex h-14 w-14 items-center justify-center rounded-pill bg-gron text-2xl text-bakgrund shadow-[0_8px_20px_rgba(0,0,0,.25)]"
      >
        +
      </Link>
    </main>
  );
}
