"use client";

import { useId } from "react";
import { useRouter } from "next/navigation";
import { Beslut } from "@/components/ui/Beslut";
import { Papper } from "@/components/ui/Papper";
import { Stegindikator } from "@/components/onboarding/Stegindikator";
import { useOnboarding } from "@/components/onboarding/OnboardingContext";
import { LagenhetIkon, RadhusIkon, VillaIkon } from "@/components/icons/VinjettIkoner";
import { cn } from "@/lib/cn";
import type { Bostadstyp, Klimatzon } from "@/lib/types";

const BOSTADSTYP_ALTERNATIV: { value: Bostadstyp; label: string; Ikon: typeof VillaIkon }[] = [
  { value: "villa", label: "Villa", Ikon: VillaIkon },
  { value: "radhus", label: "Radhus", Ikon: RadhusIkon },
  { value: "lagenhet", label: "Lägenhet", Ikon: LagenhetIkon },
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
      <h1 className="mb-5 font-fraunces text-[26px] leading-[1.2] text-mork">
        Vad är det för hus?
      </h1>
      <fieldset className="mb-5">
        <legend className="mb-2.5 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
          Bostadstyp
        </legend>
        <div className="grid grid-cols-3 gap-2">
          {BOSTADSTYP_ALTERNATIV.map((alt) => {
            const vald = bostadstyp === alt.value;
            return (
              <label
                key={alt.value}
                className={cn(
                  "flex min-h-[84px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-beslut px-1 py-3 text-center text-[13.5px]",
                  "has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-terra has-[:focus-visible]:outline-offset-2",
                  vald
                    ? "border-[1.5px] border-gron bg-gron font-medium text-bakgrund"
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
                <alt.Ikon size={28} className={vald ? "text-bakgrund" : "text-mork"} />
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
        className="mb-5 min-h-[52px] w-full rounded-beslut border border-kontroll bg-papper px-[14px] text-sm text-mork focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-terra focus-visible:outline-offset-2"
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
      <Papper className="flex items-center gap-3 px-3">
        <SverigeKarta valdZon={klimatzon} />
        <fieldset className="flex-1">
          <legend className="sr-only">Klimatzon</legend>
          <div className="flex flex-col gap-0.5">
            {KLIMATZONER.map((rad) => {
              const vald = klimatzon === rad.zon;
              return (
                <label
                  key={rad.zon}
                  className={cn(
                    "flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-fack px-2.5 py-1.5",
                    "has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-terra has-[:focus-visible]:outline-offset-2",
                    vald ? "bg-ram-ljus" : "",
                  )}
                >
                  <input
                    type="radio"
                    name="klimatzon"
                    checked={vald}
                    onChange={() => setKlimatzon(rad.zon)}
                    className="sr-only"
                  />
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-pill border border-kontroll"
                    style={{ background: rad.band }}
                  />
                  <span className={cn("flex-1 text-[12.5px] leading-snug text-mork", vald && "font-medium")}>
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
          Nästa <span aria-hidden="true">→</span>
        </Beslut>
      </div>
    </main>
  );
}

/**
 * Förenklad Sverigesiluett delad i de fyra klimatzonerna (samma färger som prickarna i listan).
 * Dekorativ — listan bredvid bär valet. Vald zon markeras med en grön nål.
 */
function SverigeKarta({ valdZon }: { valdZon: Klimatzon }) {
  const zoner: { zon: Klimatzon; y: number; h: number; nal: [number, number] }[] = [
    { zon: 1, y: 0, h: 58, nal: [36, 34] },
    { zon: 2, y: 58, h: 30, nal: [22, 74] },
    { zon: 3, y: 88, h: 34, nal: [32, 104] },
    { zon: 4, y: 122, h: 40, nal: [28, 140] },
  ];
  const kontur =
    "M33 3 C38 2 42 6 44 12 L52 30 C54 36 50 42 46 46 L41 58 C39 66 42 72 44 80 C46 90 44 98 42 106 L44 118 C44 128 40 136 36 146 C34 152 30 157 26 157 C22 156 20 150 20 144 L16 132 C13 124 12 116 12 108 L11 96 C10 86 12 76 14 66 L18 48 C21 36 25 22 29 12 Z";
  const nal = zoner.find((z) => z.zon === valdZon)?.nal;
  return (
    <svg aria-hidden="true" viewBox="0 0 60 160" className="h-[150px] w-[56px] shrink-0">
      <defs>
        <clipPath id="sverige-kontur">
          <path d={kontur} />
        </clipPath>
      </defs>
      <g clipPath="url(#sverige-kontur)">
        {zoner.map((z) => (
          <rect key={z.zon} x="0" y={z.y} width="60" height={z.h} fill={KLIMATZONER.find((k) => k.zon === z.zon)?.band} />
        ))}
      </g>
      <path d={kontur} fill="none" stroke="#8C7B66" strokeWidth="1.2" strokeLinejoin="round" />
      {nal && (
        <g>
          <circle cx={nal[0]} cy={nal[1]} r="6" fill="#3A5A40" stroke="#FDFAF6" strokeWidth="2" />
          <circle cx={nal[0]} cy={nal[1]} r="2" fill="#FDFAF6" />
        </g>
      )}
    </svg>
  );
}
