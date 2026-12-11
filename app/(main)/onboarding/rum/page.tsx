"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Beslut } from "@/components/ui/Beslut";
import { Dialog } from "@/components/ui/Dialog";
import { Stegindikator } from "@/components/onboarding/Stegindikator";
import { useOnboarding, type OnboardingRum } from "@/components/onboarding/OnboardingContext";
import { RumFormular } from "@/components/rum/RumFormular";
import { RumTypIkon } from "@/components/icons/RumTypIkon";
import { foreslagnaRum, type RumForslag } from "@/lib/onboardingRum";
import { husetsAlder } from "@/lib/hemStore";
import { cn } from "@/lib/cn";
import type { NyttRumIndata } from "@/lib/RumDataContext";

const BOSTADSTYP_LABEL: Record<string, string> = {
  villa: "en villa",
  radhus: "ett radhus",
  lagenhet: "en lägenhet",
};

function nyttTempId(): string {
  return `wiz-${Math.random().toString(36).slice(2, 9)}`;
}

/** "Sovrum 2" → "Sovrum". Rum av samma sort numreras med ett tal sist. */
function sortFor(namn: string): string {
  return namn.replace(/ \d+$/, "");
}

/** Numrerar om rummen av en sort: ett ensamt heter "Sovrum", fler heter "Sovrum 1", "Sovrum 2" … */
function numrera(rum: OnboardingRum[], sort: string): OnboardingRum[] {
  const avSorten = rum.filter((r) => sortFor(r.namn) === sort);
  const nyttNamn = new Map(
    avSorten.map((r, index) => [r.tempId, avSorten.length === 1 ? sort : `${sort} ${index + 1}`]),
  );
  return rum.map((r) => (nyttNamn.has(r.tempId) ? { ...r, namn: nyttNamn.get(r.tempId)! } : r));
}

/** En rad i listan: ett valt rum (med tempId) eller ett förslag som inte är valt. */
type Rad = { alt: RumForslag; valt: OnboardingRum | null };

export default function OnboardingRumPage() {
  const router = useRouter();
  const { bostadstyp, rum, setRum, husProfil } = useOnboarding();
  const [visaEgetRum, setVisaEgetRum] = useState(false);
  const [egetRum, setEgetRum] = useState<NyttRumIndata>({ namn: "", typ: "annat", vaning: "entreplan" });

  const mojliga = foreslagnaRum(bostadstyp);
  // Varje förslag visas som de valda rummen av sin sort (Sovrum 1, Sovrum 2), eller
  // som ett förslag att kryssa i. Egna tillagda rum (via dialogen) hör inte till den
  // fasta förslagslistan, men ska ändå synas och gå att kryssa ur — "blir ett rum som
  // alla andra".
  const avSort = (sort: string) => rum.filter((r) => sortFor(r.namn) === sort);
  const rader: Rad[] = [
    ...mojliga.flatMap((alt): Rad[] => {
      const valda = avSort(alt.namn);
      return valda.length > 0 ? valda.map((r) => ({ alt, valt: r })) : [{ alt, valt: null }];
    }),
    ...rum
      .filter((r) => !mojliga.some((m) => m.namn === sortFor(r.namn)))
      .map((r) => ({ alt: r, valt: r })),
  ];

  useEffect(() => {
    if (rum.length === 0) {
      setRum(mojliga.filter((r) => r.ifyllt).map((r) => ({ ...r, tempId: nyttTempId() })));
    }
    // Bara vid första besöket — se kommentaren i vaxlaAlternativ om varför vi inte nollställer vid ändrad bostadstyp.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function vaxla(rad: Rad) {
    if (rad.valt) {
      const kvar = rum.filter((r) => r.tempId !== rad.valt!.tempId);
      setRum(numrera(kvar, sortFor(rad.valt.namn)));
    } else {
      setRum([...rum, { ...rad.alt, tempId: nyttTempId() }]);
    }
  }

  /** "+": ett rum till av samma sort (Sovrum → Sovrum 1, Sovrum 2). */
  function enTill(rad: Rad) {
    const sort = sortFor(rad.alt.namn);
    const nytt: OnboardingRum = { ...rad.alt, namn: sort, ifyllt: true, tempId: nyttTempId() };
    setRum(numrera([...rum, nytt], sort));
  }

  function laggTillEgetRum() {
    if (!egetRum.namn.trim()) return;
    // QA-R13-01: finns sorten redan (oavsett versaler) numreras rummen, t.ex. Sovrum 1 och Sovrum 2.
    // Finns sorten inte står namnet kvar som det skrevs.
    const namn = egetRum.namn.trim();
    const befintligSort = rum
      .map((r) => sortFor(r.namn))
      .find((s) => s.toLowerCase() === sortFor(namn).toLowerCase());
    const nytt: OnboardingRum = { ...egetRum, namn: befintligSort ?? namn, ifyllt: true, tempId: nyttTempId() };
    setRum(befintligSort ? numrera([...rum, nytt], befintligSort) : [...rum, nytt]);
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
        Vilka rum har du?
      </h1>
      <p className="mb-5 text-sm leading-relaxed text-text-svag">
        Vanligt i {BOSTADSTYP_LABEL[bostadstyp]}
        {husetsAlder(husProfil) && ` från ${husetsAlder(husProfil)}`}. Ändra det som inte stämmer.
      </p>

      <fieldset className="mb-3">
        <legend className="sr-only">Vilka rum har du?</legend>
        <div className="grid grid-cols-2 gap-2">
          {rader.map((rad) => {
            const vald = rad.valt !== null;
            const namn = rad.valt?.namn ?? rad.alt.namn;
            const typ = rad.valt?.typ ?? rad.alt.typ;
            return (
              <div
                key={rad.valt?.tempId ?? `forslag-${rad.alt.namn}`}
                className={cn(
                  "relative flex rounded-beslut",
                  vald ? "border-[1.5px] border-gron bg-[rgba(58,90,64,.08)]" : "border-[1.5px] border-ram bg-papper",
                )}
              >
                <label
                  className={cn(
                    "flex min-h-[76px] flex-1 cursor-pointer flex-col justify-center gap-2 rounded-beslut py-2.5 pl-3 pr-2",
                    "has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-terra has-[:focus-visible]:outline-offset-2",
                  )}
                >
                  <input
                    type="checkbox"
                    checked={vald}
                    onChange={() => vaxla(rad)}
                    className="peer sr-only"
                  />
                  <span className="flex items-center gap-2">
                    <span
                      className={cn(
                        "flex min-h-[22px] min-w-[22px] shrink-0 items-center justify-center rounded-kontroll text-xs text-bakgrund",
                        vald ? "border-[1.5px] border-gron bg-gron" : "border-[1.5px] border-kontroll bg-papper",
                      )}
                    >
                      {vald && "✓"}
                    </span>
                    <RumTypIkon typ={typ} namn={namn} size={24} />
                  </span>
                  <span className={cn("text-[13.5px] leading-snug", vald ? "font-medium text-mork" : "text-text")}>
                    {namn}
                  </span>
                </label>
                <button
                  type="button"
                  onClick={() => enTill(rad)}
                  aria-label={`Lägg till en till: ${sortFor(namn)}`}
                  className="absolute right-0.5 top-0.5 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-beslut text-lg text-terra outline-offset-2 outline-terra focus-visible:outline-[3px]"
                >
                  +
                </button>
              </div>
            );
          })}
        </div>
      </fieldset>

      <button
        type="button"
        onClick={() => setVisaEgetRum(true)}
        className="mb-2 flex min-h-[52px] items-center gap-2.5 rounded-beslut border border-ram bg-papper px-3.5 text-left outline-offset-2 outline-terra focus-visible:outline-[3px]"
      >
        <span aria-hidden="true" className="text-lg text-terra">+</span>
        <span className="text-[13.5px] text-text-svag">Lägg till eget rum</span>
      </button>

      <div className="mt-auto pt-4">
        <Beslut
          variant="primar"
          className="w-full min-h-[52px] text-[15px] disabled:opacity-40"
          // Minst ett rum: sorteringen behöver rum att välja bland.
          disabled={rum.length === 0}
          onClick={() => router.push("/onboarding/dela")}
        >
          Nästa · {rum.length} rum <span aria-hidden="true">→</span>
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
