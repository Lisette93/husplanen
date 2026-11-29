"use client";

import { useId } from "react";
import { useRouter } from "next/navigation";
import { Beslut } from "@/components/ui/Beslut";
import { Papper } from "@/components/ui/Papper";
import { Stegindikator } from "@/components/onboarding/Stegindikator";
import { useOnboarding } from "@/components/onboarding/OnboardingContext";
import { cn } from "@/lib/cn";
import type { Bostadstyp, Klimatzon } from "@/lib/types";

const BOSTADSTYP_ALTERNATIV: { value: Bostadstyp; label: string }[] = [
  { value: "villa", label: "Villa" },
  { value: "radhus", label: "Radhus" },
  { value: "lagenhet", label: "Lägenhet" },
];

/** Äldsta året i listan. Nyast först, så att de flesta inte behöver scrolla långt. */
const FORSTA_AR = 1800;

/** Boverkets BBR-klimatzoner (energikrav) — zon I kallast i norr, zon IV varmast i söder. */
const KLIMATZONER: { zon: Klimatzon; label: string; band: string }[] = [
  { zon: 1, label: "Zon 1 · Norrbotten, Västerbotten, Jämtland", band: "#C4A98A" },
  { zon: 2, label: "Zon 2 · Dalarna, Värmland", band: "#DDD2C2" },
  { zon: 3, label: "Zon 3 · Svealand", band: "#A34E26" },
  { zon: 4, label: "Zon 4 · Skåne, Blekinge, Halland", band: "#EDE4D3" },
];

export default function OnboardingHusPage() {
  const router = useRouter();
  const {
    bostadstyp,
    setBostadstyp,
    byggar,
    setByggar,
    klimatzon,
    setKlimatzon,
  } = useOnboarding();
  const byggarId = useId();
  const iAr = new Date().getFullYear();
  const ar = Array.from({ length: iAr - FORSTA_AR + 1 }, (_, i) => iAr - i);

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <Stegindikator aktivtSteg={1} className="mb-[18px]" />
      <div className="mb-1.5 text-[10px] font-medium uppercase tracking-[1.5px] text-terra">
        Steg 1 av 4
      </div>
      <h1 className="mb-6 font-fraunces text-[26px] leading-[1.2] text-mork">
        Vad är det för hus?
      </h1>
      <fieldset className="mb-6">
        <legend className="mb-2.5 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
          Bostadstyp
        </legend>
        <div className="flex gap-2">
          {BOSTADSTYP_ALTERNATIV.map((alt) => {
            const vald = bostadstyp === alt.value;
            return (
              <label
                key={alt.value}
                className={cn(
                  "flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-pill text-center text-[13.5px]",
                  "has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-terra has-[:focus-visible]:outline-offset-2",
                  vald
                    ? "bg-gron font-medium text-bakgrund"
                    : "border-[1.5px] border-kontroll bg-papper text-text",
                )}
              >
                <input
                  type="radio"
                  name="bostadstyp"
                  value={alt.value}
                  checked={vald}
                  onChange={() => setBostadstyp(alt.value)}
                  className="sr-only"
                />
                {alt.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <label
        htmlFor={byggarId}
        className="mb-2.5 block text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag"
      >
        Byggår
      </label>
      <select
        id={byggarId}
        value={byggar ?? ""}
        onChange={(event) => setByggar(event.target.value ? Number(event.target.value) : null)}
        className="mb-6 min-h-[52px] w-full rounded-beslut border border-kontroll bg-papper px-[14px] text-sm text-mork focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
      >
        <option value="">Vet inte</option>
        {ar.map((a) => (
          <option key={a} value={a}>
            {a}
          </option>
        ))}
      </select>

      <div className="mb-2.5 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
        Klimatzon
      </div>
      <Papper>
        <fieldset>
          <legend className="sr-only">Klimatzon</legend>
          <div className="flex flex-col gap-1">
            {KLIMATZONER.map((rad) => {
              const vald = klimatzon === rad.zon;
              return (
                <label
                  key={rad.zon}
                  className={cn(
                    "flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-fack px-2.5",
                    "has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-terra has-[:focus-visible]:outline-offset-2",
                    vald ? "border-[1.5px] border-gron" : "border border-ram-ljus",
                  )}
                  style={vald ? { background: "rgba(58,90,64,.08)" } : undefined}
                >
                  <input
                    type="radio"
                    name="klimatzon"
                    checked={vald}
                    onChange={() => setKlimatzon(rad.zon)}
                    className="sr-only"
                  />
                  <span
                    className="h-3 w-6 shrink-0 rounded-[3px]"
                    style={{ background: rad.band }}
                  />
                  <span className={cn("flex-1 text-[12.5px] text-mork", vald && "font-medium")}>
                    {rad.label}
                  </span>
                  {vald && <span className="text-[11.5px] font-medium text-gron">Vald</span>}
                </label>
              );
            })}
          </div>
        </fieldset>
      </Papper>

      <div className="mt-auto pt-6">
        <Beslut
          variant="primar"
          className="w-full min-h-[52px] text-[15px]"
          onClick={() => router.push("/onboarding/rum")}
        >
          Nästa
        </Beslut>
      </div>
    </main>
  );
}
