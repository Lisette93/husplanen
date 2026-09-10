"use client";

import { useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Beslut } from "@/components/ui/Beslut";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import { getAktuellPerson, getPersoner } from "@/lib/data";
import { useRumData } from "@/lib/RumDataContext";
import type { Atgard } from "@/lib/types";

type TilldelaDialogProps = {
  atgard: Atgard;
  rumNamn?: string;
  open: boolean;
  onClose: () => void;
};

function knapptext(antal: number): string {
  if (antal === 0) return "Tilldela ingen";
  if (antal === 1) return "Tilldela en person";
  if (antal === 2) return "Tilldela två personer";
  return `Tilldela ${antal} personer`;
}

/** Skärm 12 — de invalda personernas namn, inte "han/hon", så förklaringen inte gissar kön. */
function forklaringstext(namn: string[]): string {
  if (namn.length === 0) {
    return "Ingen är tilldelad. Åtgärden ligger kvar bekräftad, redo att tilldelas senare.";
  }
  if (namn.length === 1) {
    return `${namn[0]} får en notis och kan markera den klar. Hen kan inte ändra prioritet eller rum.`;
  }
  return `${namn.join(" och ")} delar den och kan markera den klar tillsammans. Ingen av dem kan ändra prioritet eller rum.`;
}

/**
 * Skärm 12 — "Vem hjälps åt?". BYGGREGLER §6 låser hushållet till Sara och
 * Karl; ingen inbjuden-men-osvarad medlem finns i exempeldatan, så den
 * raden (granskningens anmärkning) är utelämnad snarare än fejkad.
 */
export function TilldelaDialog({ atgard, rumNamn, open, onClose }: TilldelaDialogProps) {
  const { atgarder, tilldelaAtgard } = useRumData();
  const viewer = getAktuellPerson();
  const personer = getPersoner();
  const [valda, setValda] = useState<string[]>(atgard.tilldeladePersonIds);

  function vaxla(personId: string) {
    setValda((forra) =>
      forra.includes(personId) ? forra.filter((id) => id !== personId) : [...forra, personId],
    );
  }

  function spara() {
    tilldelaAtgard(atgard.id, valda);
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} title="Vem hjälps åt?">
      <p className="mb-4 text-[13px] text-text-svag">
        {atgard.rubrik} · {rumNamn ?? "Okänt rum"} · välj en eller flera
      </p>

      <fieldset>
        <legend className="sr-only">Vem hjälps åt?</legend>
        {personer.map((person) => {
          const checked = valda.includes(person.id);
          const pagaende = atgarder.filter(
            (a) => a.tilldeladePersonIds.includes(person.id) && a.tillstand !== "klar",
          ).length;
          return (
            <label
              key={person.id}
              className={cn(
                "flex min-h-[56px] cursor-pointer items-center gap-3 border-b border-ram-ljus last:border-b-0",
                "has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-terra has-[:focus-visible]:outline-offset-2",
              )}
            >
              <Avatar initial={person.initial} farg={person.avatarfarg} storlek={36} />
              <span className="flex-1">
                <span className="block text-sm font-medium text-mork">
                  {person.namn}
                  {person.id === viewer.id ? " (du)" : ""}
                </span>
                <span className="block text-xs text-text-svag">
                  {person.planerare ? "Kan planera" : "Medlem"} · {pagaende} pågående
                </span>
              </span>
              <input
                type="checkbox"
                checked={checked}
                onChange={() => vaxla(person.id)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-kontroll border-[1.5px] text-xs text-bakgrund",
                  checked ? "border-gron bg-gron" : "border-streckad bg-transparent",
                )}
              >
                {checked && "✓"}
              </span>
            </label>
          );
        })}
      </fieldset>

      <div className="mt-4 rounded-beslut bg-ram-ljus p-[14px] text-[12.5px] leading-normal text-text">
        {forklaringstext(valda.map((id) => personer.find((p) => p.id === id)?.namn ?? "Någon"))}
      </div>

      <Beslut variant="primar" className="mt-4 min-h-[52px] w-full text-[15px]" onClick={spara}>
        {knapptext(valda.length)}
      </Beslut>
      <button
        type="button"
        className="min-h-[44px] w-full text-[13px] text-text-svag"
        onClick={() => setValda([])}
      >
        Ingen tilldelad ännu
      </button>
    </Dialog>
  );
}
