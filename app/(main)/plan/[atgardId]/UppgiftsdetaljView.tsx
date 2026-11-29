"use client";

import { useState } from "react";
import Link from "next/link";
import { Pill } from "@/components/ui/Pill";
import { Beslut } from "@/components/ui/Beslut";
import { Avatar } from "@/components/ui/Avatar";
import { Checkbox } from "@/components/ui/Checkbox";
import { Tid } from "@/components/ui/Tid";
import { TidslinjeDialog } from "@/components/tidslinje/TidslinjeDialog";
import { TilldelaDialog } from "@/components/plan/TilldelaDialog";
import { AndraForslagDialog } from "@/components/plan/AndraForslagDialog";
import { BerattaMer } from "@/components/plan/BerattaMer";
import { PlaneraIn } from "@/components/plan/PlaneraIn";
import { getPerson, getAktuellPerson, uppraknaNamn, formateraTidslinjedatum } from "@/lib/data";
import { useRumData } from "@/lib/RumDataContext";
import { useTillbaka } from "@/components/nav/AppHistorik";
import { formateraKostnad } from "@/lib/kostnad";

export function UppgiftsdetaljView({ atgardId }: { atgardId: string }) {
  const tillbaka = useTillbaka("/plan?flik=atgarder");
  const { atgarder, rum: allaRum, markeraAtgardKlar, vaxlaForarbete } = useRumData();
  const [visaTidslinjeDialog, setVisaTidslinjeDialog] = useState(false);
  const [visaTilldelaDialog, setVisaTilldelaDialog] = useState(false);
  const [visaAndraDialog, setVisaAndraDialog] = useState(false);
  const atgard = atgarder.find((a) => a.id === atgardId);

  if (!atgard) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-2 px-5 text-center">
        <h1 className="text-sm text-text-svag">Åtgärden finns inte längre.</h1>
        <button onClick={tillbaka} className="min-h-[44px] text-sm font-medium text-terra">
          ← Tillbaka
        </button>
      </main>
    );
  }

  const rum = allaRum.find((r) => r.id === atgard.rumId);
  const klar = atgard.tillstand === "klar";
  const tilldelade = atgard.tilldeladePersonIds
    .map((id) => getPerson(id))
    .filter((person): person is NonNullable<typeof person> => Boolean(person));
  const viewer = getAktuellPerson();

  let tilldelningsetikett: string;
  let tilldelningsnamn: string;
  if (tilldelade.length >= 2) {
    tilldelningsetikett = "Ni gör den tillsammans";
    tilldelningsnamn = uppraknaNamn(tilldelade.map((person) => person.namn));
  } else if (tilldelade.length === 1 && tilldelade[0].id === viewer.id) {
    tilldelningsetikett = "Du gör den här";
    tilldelningsnamn = tilldelade[0].namn;
  } else if (tilldelade.length === 1) {
    tilldelningsetikett = "Tilldelad";
    tilldelningsnamn = tilldelade[0].namn;
  } else {
    tilldelningsetikett = "";
    tilldelningsnamn = "";
  }

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <div className="mb-5 flex items-center justify-between">
        <button
          onClick={tillbaka}
          className="min-h-[44px] py-3 text-sm text-text-svag"
        >
          ← Tillbaka
        </button>
        {rum && (
          <Link href={`/plan/rum/${rum.id}`} className="min-h-[44px] min-w-[44px] py-3 text-right text-[13px] font-medium text-terra">
            {rum.namn} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>

      <div className="mb-2.5 flex gap-2">
        <Pill variant="neutral">{atgard.prioritet}</Pill>
        <Pill variant="neutral">{atgard.insats}</Pill>
      </div>

      <h1 className="mb-1.5 font-fraunces text-2xl text-mork">{atgard.rubrik}</h1>
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-[13px] text-text-svag">
          <Tid tid={atgard.tidsuppskattning} className="align-bottom" /> · {atgard.prioritet} · {rum?.namn}
          {atgard.narDatum && ` · ${formateraTidslinjedatum(atgard.narDatum)}`}
        </p>
        {!klar && (
          <button
            type="button"
            onClick={() => setVisaAndraDialog(true)}
            aria-label="Ändra rum, prioritet, kostnad och datum"
            className="min-h-[44px] shrink-0 px-1 text-[13px] font-medium text-terra"
          >
            Ändra
          </button>
        )}
      </div>

      {!klar && <PlaneraIn atgard={atgard} className="-mt-2 mb-2" />}

      {atgard.uppskattadKostnad && (
        <p className="mb-4 text-[13px] text-text">
          Uppskattad kostnad:{" "}
          <span className="font-medium text-mork">{formateraKostnad(atgard.uppskattadKostnad)}</span>
        </p>
      )}

      {tilldelade.length === 0 ? (
        <div className="mb-5 flex min-h-[44px] items-center justify-between gap-3 rounded-beslut border-[1.5px] border-dashed border-streckad bg-papper py-1 pr-1 pl-[14px]">
          <span className="text-sm text-text">Ingen gör den än</span>
          <button
            type="button"
            onClick={() => setVisaTilldelaDialog(true)}
            aria-label="Välj vem som gör den"
            className="min-h-[44px] min-w-[44px] px-3 text-[13px] font-medium text-terra"
          >
            Välj
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setVisaTilldelaDialog(true)}
          className="mb-5 flex min-h-[44px] items-center gap-3 rounded-beslut border-[1.5px] border-ram-stark bg-papper px-[14px] py-3 text-left"
        >
          <div className="flex">
            {tilldelade.map((person, index) => (
              <Avatar
                key={person.id}
                initial={person.initial}
                farg={person.avatarfarg}
                storlek={30}
                className={index > 0 ? "-ml-2.5" : undefined}
              />
            ))}
          </div>
          <div className="flex-1">
            <div className="text-[11px] uppercase tracking-[0.5px] text-text-svag">
              {tilldelningsetikett}
            </div>
            <div className="text-sm font-medium text-mork">{tilldelningsnamn}</div>
          </div>
          <span aria-hidden="true" className="px-1 text-lg text-text-svag">
            ›
          </span>
        </button>
      )}

      <div className="mb-2.5 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
        Varför
      </div>
      <p className="mb-5 text-sm leading-relaxed text-text">{atgard.motivering}</p>

      {atgard.foljdfraga && !klar && <BerattaMer atgard={atgard} rumNamn={rum?.namn} />}

      {atgard.forarbetslista.length > 0 && (
        <fieldset className="mb-5">
          <legend className="mb-1 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
            Förarbete
          </legend>
          <div className="divide-y divide-ram-ljus">
            {atgard.forarbetslista.map((punkt) => (
              <Checkbox
                key={punkt}
                label={punkt}
                checked={atgard.avbockatForarbete?.includes(punkt) ?? false}
                onChange={() => vaxlaForarbete(atgard.id, punkt)}
              />
            ))}
          </div>
        </fieldset>
      )}

      <div className="mt-auto flex flex-col gap-2 pt-6">
        <Beslut
          variant="primar"
          disabled={klar}
          onClick={() => {
            markeraAtgardKlar(atgard.id);
            setVisaTidslinjeDialog(true);
          }}
        >
          {klar ? "Klar ✓" : "Markera klar ✓"}
        </Beslut>
        {/* // DOLD till efter användartest — bokning finns inte än (QA-10).
        <Beslut variant="sekundar">Boka en tid</Beslut>
        */}
      </div>

      <TidslinjeDialog
        // Ny för varje öppning: tomma fält och den aktuella uppskattningen.
        key={visaTidslinjeDialog ? "tidslinje-oppen" : "tidslinje-stangd"}
        atgard={atgard}
        open={visaTidslinjeDialog}
        onClose={() => setVisaTidslinjeDialog(false)}
      />
      <AndraForslagDialog
        key={visaAndraDialog ? "andra-oppen" : "andra-stangd"}
        atgard={atgard}
        open={visaAndraDialog}
        onClose={() => setVisaAndraDialog(false)}
      />
      <TilldelaDialog
        key={visaTilldelaDialog ? "oppen" : "stangd"}
        atgard={atgard}
        rumNamn={rum?.namn}
        open={visaTilldelaDialog}
        onClose={() => setVisaTilldelaDialog(false)}
      />
    </main>
  );
}
