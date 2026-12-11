import Link from "next/link";
import { HusIllustration } from "@/components/onboarding/HusIllustration";

/**
 * Välkomstskärmen före onboardingens steg 1. Hem (första besöket) och
 * /aterstall leder hit. Ingen stegindikator — stegen börjar på /onboarding/hus.
 */
export default function OnboardingValkomstPage() {
  return (
    <main className="flex flex-1 flex-col px-5 pt-10 pb-6">
      <HusIllustration className="mx-auto h-auto w-full max-w-[320px]" />
      <h1 className="mt-8 mb-3 font-fraunces text-[30px] leading-tight text-mork">Välkommen till Husplanen</h1>
      <p className="text-[15px] leading-relaxed text-text">
        Samla allt som behöver göras hemma på ett ställe. Husplanen hjälper dig se vad som är viktigast just nu,
        och sparar husets historik så att du hittar den när du behöver den.
      </p>
      <div className="mt-auto pt-8">
        <Link
          href="/onboarding/hus"
          className="flex min-h-[52px] w-full items-center justify-center rounded-beslut bg-gron px-4 text-[15px] font-medium text-bakgrund outline-offset-2 outline-terra focus-visible:outline-[3px]"
        >
          Kom igång
        </Link>
      </div>
    </main>
  );
}
