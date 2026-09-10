"use client";

import { useId } from "react";
import { TextField } from "@/components/ui/TextField";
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
        label="Namn"
        hint="Kalla det vad ni kallar det hemma."
        value={varde.namn}
        onChange={(event) => onAndra({ namn: event.target.value })}
      />

      <fieldset>
        <legend className="mb-2.5 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
          Typ
        </legend>
        <div className="flex flex-wrap gap-2">
          {TYP_ALTERNATIV.map((alt) => (
            <label
              key={alt.value}
              className={cn(
                "inline-flex min-h-[44px] cursor-pointer items-center rounded-pill border-[1.5px] px-[14px] text-[13px]",
                "has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-terra has-[:focus-visible]:outline-offset-2",
                varde.typ === alt.value
                  ? "border-transparent bg-gron font-medium text-bakgrund"
                  : "border-ram-stark bg-papper text-text",
              )}
            >
              <input
                type="radio"
                name={typNamn}
                value={alt.value}
                checked={varde.typ === alt.value}
                onChange={() => onAndra({ typ: alt.value })}
                className="sr-only"
              />
              {alt.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2.5 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
          Våning
        </legend>
        <div className="flex flex-col gap-1">
          {VANING_ALTERNATIV.map((alt) => {
            const vald = varde.vaning === alt.value;
            return (
              <label
                key={alt.value}
                className={cn(
                  "flex min-h-[52px] cursor-pointer items-center gap-3 rounded-fack border bg-papper px-[14px]",
                  "has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-terra has-[:focus-visible]:outline-offset-2",
                  vald ? "border-[1.5px] border-gron" : "border-ram-ljus",
                )}
              >
                <input
                  type="radio"
                  name={vaningNamn}
                  value={alt.value}
                  checked={vald}
                  onChange={() => onAndra({ vaning: alt.value })}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-pill border-[1.5px] text-[10px] text-bakgrund",
                    vald ? "border-gron bg-gron" : "border-streckad",
                  )}
                >
                  {vald && "✓"}
                </span>
                <span className={cn("text-sm", vald ? "font-medium text-mork" : "text-text")}>
                  {alt.label}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
