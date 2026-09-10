"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pill } from "@/components/ui/Pill";
import { Beslut } from "@/components/ui/Beslut";
import { Avatar } from "@/components/ui/Avatar";
import { Checkbox } from "@/components/ui/Checkbox";
import { TidslinjeDialog } from "@/components/tidslinje/TidslinjeDialog";
import { TilldelaDialog } from "@/components/plan/TilldelaDialog";
import { getPerson, getPersoner, getAktuellPerson } from "@/lib/data";
import { useRumData } from "@/lib/RumDataContext";

export function UppgiftsdetaljView({ atgardId }: { atgardId: string }) {
  const router = useRouter();
  const { atgarder, rum: allaRum, markeraAtgardKlar } = useRumData();
  const [visaTidslinjeDialog, setVisaTidslinjeDialog] = useState(false);
  const [visaTilldelaDialog, setVisaTilldelaDialog] = useState(false);
  const atgard = atgarder.find((a) => a.id === atgardId);

  if (!atgard) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-2 px-5 text-center">
        <p className="text-sm text-text-svag">Åtgärden finns inte längre.</p>
        <button onClick={() => router.back()} className="min-h-[44px] text-sm font-medium text-terra">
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
  const planerare = getPersoner().find((person) => person.planerare);
  const viewarAssigned = atgard.tilldeladePersonIds.includes(viewer.id);

  let tilldelningsetikett: string;
  let tilldelningsnamn: string;
  if (tilldelade.length >= 2) {
    tilldelningsetikett = "Ni gör den tillsammans";
    tilldelningsnamn = tilldelade.map((person) => person.namn).join(" och ");
  } else if (tilldelade.length === 1 && tilldelade[0].id === viewer.id) {
    tilldelningsetikett = "Du gör den här";
    tilldelningsnamn = tilldelade[0].namn;
  } else if (tilldelade.length === 1) {
    tilldelningsetikett = "Tilldelad";
    tilldelningsnamn = tilldelade[0].namn;
  } else {
    tilldelningsetikett = "Ingen tilldelad";
    tilldelningsnamn = "—";
  }

  const restriktionstext = viewarAssigned
    ? `${planerare?.namn ?? "Planeraren"} planerar den här. Du kan göra den och markera den klar.`
    : `${tilldelade.map((person) => person.namn).join(" och ") || "Ingen"} är tilldelad den här.`;

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <div className="mb-5 flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="min-h-[44px] py-3 text-sm text-text-svag"
        >
          ← Tillbaka
        </button>
        <span className="py-3 text-[13px] font-medium text-terra">{rum?.namn} →</span>
      </div>

      <div className="mb-2.5 flex gap-2">
        <Pill variant="neutral">{atgard.prioritet}</Pill>
        <Pill variant="neutral">{atgard.insats}</Pill>
      </div>

      <h1 className="mb-1.5 font-fraunces text-2xl text-mork">{atgard.rubrik}</h1>
      <p className="mb-5 text-[13px] text-text-svag">
        {atgard.tidsuppskattning} · {atgard.prioritet} · {rum?.namn}
      </p>

      <button
        type="button"
        onClick={() => setVisaTilldelaDialog(true)}
        className="mb-3 flex min-h-[44px] items-center gap-3 rounded-beslut border-[1.5px] border-ram-stark bg-papper px-[14px] py-3 text-left"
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
          {tilldelade.length === 0 && <Avatar initial="?" farg="#7A5E4C" storlek={30} />}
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

      <div className="mb-5 flex items-start gap-2.5 rounded-beslut border-[1.5px] border-dashed border-streckad p-[14px]">
        <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-pill border-[1.5px] border-text-svag text-xs text-text-svag">
          i
        </span>
        <p className="text-[13px] leading-normal text-text">
          <strong className="text-mork">{restriktionstext}</strong>{" "}
          <button className="font-medium text-terra underline underline-offset-2">
            Föreslå en ändring
          </button>
        </p>
      </div>

      <div className="mb-2.5 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
        Varför
      </div>
      <p className="mb-5 text-sm leading-relaxed text-text">{atgard.motivering}</p>

      {atgard.forarbetslista.length > 0 && (
        <fieldset className="mb-5">
          <legend className="mb-1 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
            Förarbete
          </legend>
          <div className="divide-y divide-ram-ljus">
            {atgard.forarbetslista.map((punkt) => (
              <Checkbox key={punkt} label={punkt} />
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
        <Beslut variant="sekundar">Boka en tid</Beslut>
      </div>

      <TidslinjeDialog
        atgard={atgard}
        open={visaTidslinjeDialog}
        onClose={() => setVisaTidslinjeDialog(false)}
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
