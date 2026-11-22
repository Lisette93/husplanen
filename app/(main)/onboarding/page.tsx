import Link from "next/link";

/**
 * Välkomstskärmen före onboardingens steg 1. Hem (första besöket) och
 * /aterstall leder hit. Ingen stegindikator — stegen börjar på /onboarding/hus.
 */
export default function OnboardingValkomstPage() {
  return (
    <main className="flex flex-1 flex-col px-5 pt-10 pb-6">
      <HusIllustration />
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

/** Ett hus med en lista bredvid, i paletten (sand, terra, grön). Dekorativ. */
function HusIllustration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 200"
      className="mx-auto h-auto w-full max-w-[320px]"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Mark */}
      <ellipse cx="160" cy="182" rx="150" ry="12" fill="#EDE4D3" />
      {/* Huset */}
      <rect x="40" y="86" width="132" height="94" rx="4" fill="#DDD2C2" />
      <path d="M28 92 L106 30 L184 92 Z" fill="#A34E26" />
      <rect x="140" y="40" width="16" height="30" fill="#A34E26" />
      <rect x="62" y="108" width="34" height="30" rx="3" fill="#FDFAF6" />
      <path d="M79 108 V138 M62 123 H96" stroke="#DDD2C2" strokeWidth="3" />
      <rect x="116" y="120" width="32" height="60" rx="3" fill="#3A5A40" />
      <circle cx="141" cy="152" r="2.5" fill="#E4ECE3" />
      {/* Listan */}
      <rect x="196" y="58" width="104" height="122" rx="12" fill="#FDFAF6" stroke="#DDD2C2" strokeWidth="2" />
      <circle cx="216" cy="86" r="7" fill="#3A5A40" />
      <path d="M212.5 86 L215 88.5 L219.5 83.5" stroke="#FDFAF6" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="230" y="82" width="54" height="8" rx="4" fill="#E4ECE3" />
      <circle cx="216" cy="116" r="7" fill="#3A5A40" />
      <path d="M212.5 116 L215 118.5 L219.5 113.5" stroke="#FDFAF6" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="230" y="112" width="44" height="8" rx="4" fill="#E4ECE3" />
      <circle cx="216" cy="146" r="6" fill="#C4673A" />
      <rect x="230" y="142" width="50" height="8" rx="4" fill="#F6E3D8" />
    </svg>
  );
}
