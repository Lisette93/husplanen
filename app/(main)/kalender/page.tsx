"use client";

import Link from "next/link";

export default function KalenderPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-2 text-center">
      <h1 className="font-fraunces text-2xl text-text">Kalender</h1>
      <p className="text-sm text-text-svag">Kommer i ett senare steg.</p>

      <Link
        href="/kalender/ny"
        aria-label="Ny syssla"
        className="fixed bottom-24 right-[max(1.25rem,calc((100vw-390px)/2+1.25rem))] z-10 flex h-14 w-14 items-center justify-center rounded-pill bg-gron text-2xl text-bakgrund shadow-[0_8px_20px_rgba(0,0,0,.25)]"
      >
        +
      </Link>
    </main>
  );
}
