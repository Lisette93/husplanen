"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Beslut } from "@/components/ui/Beslut";
import { Dialog } from "@/components/ui/Dialog";
import { Stegindikator } from "@/components/onboarding/Stegindikator";
import { useOnboarding, type OnboardingRum } from "@/components/onboarding/OnboardingContext";
import { RumFormular } from "@/components/rum/RumFormular";
import { foreslagnaRum, type RumForslag } from "@/lib/onboardingRum";
import { getHus, artionde } from "@/lib/data";
import { cn } from "@/lib/cn";
import type { NyttRumIndata } from "@/lib/RumDataContext";

const BOSTADSTYP_LABEL: Record<string, string> = {
  villa: "villa",
  radhus: "radhus",
  lagenhet: "lägenhet",
};

function nyttTempId(): string {
  return `wiz-${Math.random().toString(36).slice(2, 9)}`;
}

export default function OnboardingRumPage() {
  const router = useRouter();
  const hus = getHus();
  const { bostadstyp, rum, setRum } = useOnboarding();
  const [visaEgetRum, setVisaEgetRum] = useState(false);
  const [egetRum, setEgetRum] = useState<NyttRumIndata>({ namn: "", typ: "annat", vaning: "entreplan" });

  const mojliga = foreslagnaRum(bostadstyp);
  // Egna tillagda rum (via dialogen) hör inte till den fasta förslagslistan,
  // men ska ändå synas och gå att kryssa ur — "blir ett rum som alla andra".
  const anpassade = rum.filter((r) => !mojliga.some((m) => m.namn === r.namn));
  const rutor = [...mojliga, ...anpassade];

  useEffect(() => {
    if (rum.length === 0) {
      setRum(mojliga.filter((r) => r.ifyllt).map((r) => ({ ...r, tempId: nyttTempId() })));
    }
    // Bara vid första besöket — se kommentaren i vaxlaAlternativ om varför vi inte nollställer vid ändrad bostadstyp.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function arKryssad(alt: RumForslag): boolean {
    return rum.some((r) => r.namn === alt.namn);
  }

  function vaxlaAlternativ(alt: RumForslag) {
    if (arKryssad(alt)) {
      setRum(rum.filter((r) => r.namn !== alt.namn));
    } else {
      setRum([...rum, { ...alt, tempId: nyttTempId() }]);
    }
  }

  function laggTillEgetRum() {
    if (!egetRum.namn.trim()) return;
    const nytt: OnboardingRum = { ...egetRum, namn: egetRum.namn.trim(), ifyllt: true, tempId: nyttTempId() };
    setRum([...rum, nytt]);
    setEgetRum({ namn: "", typ: "annat", vaning: "entreplan" });
    setVisaEgetRum(false);
  }

  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-4">
      <Stegindikator aktivtSteg={2} className="mb-[18px]" />
      <div className="mb-1.5 text-[10px] font-medium uppercase tracking-[1.5px] text-terra">
        Steg 2 av 4
      </div>
      <h1 className="mb-2 font-fraunces text-[26px] leading-[1.2] text-mork">
        Vilka rum
        <br />
        har du?
      </h1>
      <p className="mb-5 text-sm leading-relaxed text-text-svag">
        Vi har kryssat av det som är vanligt i en {BOSTADSTYP_LABEL[bostadstyp]} från{" "}
        {artionde(hus.byggar)}. Rätta oss.
      </p>

      <fieldset className="mb-3">
        <legend className="sr-only">Vilka rum har du?</legend>
        <div className="grid grid-cols-2 gap-2">
          {rutor.map((alt) => {
            const vald = arKryssad(alt);
            return (
              <label
                key={alt.namn}
                className={cn(
                  "flex min-h-[56px] cursor-pointer items-center gap-2.5 rounded-fack bg-papper px-3",
                  "has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-terra has-[:focus-visible]:outline-offset-2",
                  vald ? "border-[1.5px] border-gron" : "border border-ram-ljus",
                )}
              >
                <input
                  type="checkbox"
                  checked={vald}
                  onChange={() => vaxlaAlternativ(alt)}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    "flex min-h-[22px] min-w-[22px] shrink-0 items-center justify-center rounded-kontroll text-xs text-bakgrund",
                    vald ? "border-[1.5px] border-gron bg-gron" : "border-[1.5px] border-kontroll",
                  )}
                >
                  {vald && "✓"}
                </span>
                <span className={cn("text-[13.5px]", vald ? "font-medium text-mork" : "text-text")}>
                  {alt.namn}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <button
        type="button"
        onClick={() => setVisaEgetRum(true)}
        className="mb-2 flex min-h-[56px] items-center gap-2.5 rounded-fack border-[1.5px] border-dashed border-streckad px-3.5 text-left"
      >
        <span className="text-lg text-terra">+</span>
        <span className="text-[13.5px] font-medium text-terra">Lägg till eget rum</span>
      </button>
      <p className="mb-2 text-xs leading-normal text-text-svag">
        Har du en snickarbod, en altan eller ett växthus — lägg till det. Det blir ett rum som alla
        andra.
      </p>

      <div className="mt-auto pt-4">
        <Beslut
          variant="primar"
          className="w-full min-h-[52px] text-[15px]"
          onClick={() => router.push("/onboarding/dela")}
        >
          Nästa · {rum.length} rum
        </Beslut>
      </div>

      <Dialog open={visaEgetRum} onClose={() => setVisaEgetRum(false)} title="Nytt rum">
        <RumFormular varde={egetRum} onAndra={(patch) => setEgetRum({ ...egetRum, ...patch })} />
        <Beslut
          variant="primar"
          className="mt-5 w-full min-h-[48px]"
          disabled={!egetRum.namn.trim()}
          onClick={laggTillEgetRum}
        >
          Lägg till rummet
        </Beslut>
      </Dialog>
    </main>
  );
}
