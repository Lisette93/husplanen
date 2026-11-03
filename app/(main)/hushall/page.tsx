"use client";

import Link from "next/link";
import { Papper } from "@/components/ui/Papper";
import { Avatar } from "@/components/ui/Avatar";
import { useTillbaka } from "@/components/nav/AppHistorik";
import { getAktuellPerson, getPersoner } from "@/lib/data";
import { useRumData } from "@/lib/RumDataContext";

/**
 * Skärm 7 — Hushåll (QA-09). Medlemmarna och vad var och en gör just nu,
 * inte behörighetsnivåer: det finns inga roller, tilldelning visar bara vem
 * som gör vad. Delningskod, inbjudan och notisinställningar är utanför det
 * här steget — delning fungerar inte utan backend.
 */
export default function HushallPage() {
  const tillbaka = useTillbaka("/");
  const { atgarder } = useRumData();
  const viewer = getAktuellPerson();

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <div className="mb-4 flex items-center gap-3">
        <button
          onClick={tillbaka}
          aria-label="Tillbaka"
          className="flex h-11 w-11 -ml-2.5 items-center justify-center text-lg text-text"
        >
          ←
        </button>
        <h1 className="font-fraunces text-[22px] text-mork">Hushållet</h1>
      </div>
      <p className="mb-5 text-[13.5px] leading-normal text-text-svag">
        Alla kan lägga till, ändra och bocka av. Här ser ni vem som gör vad just nu.
      </p>

      <ul className="flex flex-col gap-2">
        {getPersoner().map((person) => {
          const pagaende = atgarder.filter(
            (a) => a.tilldeladePersonIds.includes(person.id) && a.tillstand !== "klar",
          );
          return (
            <li key={person.id}>
              <Papper className="flex items-start gap-3">
                <Avatar initial={person.initial} farg={person.avatarfarg} storlek={36} />
                <div className="flex-1">
                  <div className="text-[15px] font-medium text-mork">
                    {person.namn}
                    {person.id === viewer.id ? " (du)" : ""}
                  </div>
                  {pagaende.length === 0 ? (
                    <div className="text-[13px] text-text-svag">Gör inget just nu</div>
                  ) : (
                    <>
                      <div className="text-[13px] text-text-svag">
                        Gör {pagaende.length} {pagaende.length === 1 ? "sak" : "saker"}
                      </div>
                      <ul className="mt-0.5 flex flex-col text-[13px] text-text">
                        {pagaende.map((a) => (
                          <li key={a.id}>
                            <Link
                              href={`/plan/${a.id}`}
                              className="flex min-h-[44px] items-center justify-between gap-2"
                            >
                              {a.rubrik}
                              <span aria-hidden="true" className="text-terra">
                                →
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </Papper>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
