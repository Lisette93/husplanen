"use client";

import { useId } from "react";
import { TextField } from "@/components/ui/TextField";
import { RumTypIkon } from "@/components/icons/RumTypIkon";
import { cn } from "@/lib/cn";
import type { NyttRumIndata } from "@/lib/RumDataContext";
import type { RumsTyp, Vaning } from "@/lib/types";

const TYP_ALTERNATIV: { value: RumsTyp; label: string }[] = [
  { value: "kok", label: "Kök" },
  { value: "badrum", label: "Badrum" },
  { value: "sovrum", label: "Sovrum" },
  { value: "vardagsrum", label: "Vardagsrum" },
  { value: "hall", label: "Hall" },
  { value: "utomhus", label: "Utomhus" },
  { value: "garage", label: "Garage" },
  { value: "annat", label: "Annat" },
];

const VANING_ALTERNATIV: { value: Vaning; label: string }[] = [
  { value: "entreplan", label: "Entréplan" },
  { value: "overvaning", label: "Övervåning" },
  { value: "kallare", label: "Källare" },
  { value: "utomhus", label: "Utomhus" },
];

type RumFormularProps = {
  varde: NyttRumIndata;
  onAndra: (patch: Partial<NyttRumIndata>) => void;
};

export function RumFormular({ varde, onAndra }: RumFormularProps) {
  const typNamn = useId();
  const vaningNamn = useId();

  return (
    <div className="flex flex-col gap-[22px]">
      <TextField
        label="Rumsnamn"
        value={varde.namn}
        onChange={(event) => onAndra({ namn: event.target.value })}
      />

      <fieldset>
        <legend className="mb-2.5 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
          Typ av rum
        </legend>
        <div className="grid grid-cols-4 gap-2">
          {TYP_ALTERNATIV.map((alt) => {
            const vald = varde.typ === alt.value;
            return (
              <label
                key={alt.value}
                className={cn(
                  "flex min-h-[76px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-beslut border-[1.5px] px-0.5 py-2 text-center text-[11.5px] leading-tight",
                  "has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-terra has-[:focus-visible]:outline-offset-2",
                  vald ? "border-gron bg-gron font-medium text-bakgrund" : "border-ram bg-papper text-text",
                )}
              >
                <input
                  type="radio"
                  name={typNamn}
                  value={alt.value}
                  checked={vald}
                  onChange={() => onAndra({ typ: alt.value })}
                  className="sr-only"
                />
                {/* På grön yta får ikonen en ljus platta, annars försvinner dess gröna delar. */}
                <span className={cn("flex h-9 w-9 items-center justify-center rounded-pill", vald && "bg-papper")}>
                  <RumTypIkon typ={alt.value} size={28} />
                </span>
                {alt.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2.5 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
          Våning
        </legend>
        <div className="flex flex-wrap gap-2">
          {VANING_ALTERNATIV.map((alt) => {
            const vald = varde.vaning === alt.value;
            return (
              <label
                key={alt.value}
                className={cn(
                  "inline-flex min-h-[44px] cursor-pointer items-center rounded-pill border-[1.5px] px-4 text-[13px]",
                  "has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-terra has-[:focus-visible]:outline-offset-2",
                  vald ? "border-gron bg-gron font-medium text-bakgrund" : "border-kontroll bg-papper text-text",
                )}
              >
                <input
                  type="radio"
                  name={vaningNamn}
                  value={alt.value}
                  checked={vald}
                  onChange={() => onAndra({ vaning: alt.value })}
                  className="sr-only"
                />
                {alt.label}
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
