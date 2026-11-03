import Link from "next/link";

/**
 * Rummets sidor för ett rum som tagits bort i den här sessionen. Medan appen
 * går till /plan visas ingenting, så att inget blinkar till (QA-R3-03).
 * Därefter, om man går framåt i historiken till rummet, en förklaring och
 * vägen tillbaka till Plan (QA-R3b-01).
 */
export function BorttagetRum({ pagar }: { pagar: boolean }) {
  if (pagar) return <main className="flex flex-1 flex-col" />;
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-2 px-5 text-center">
      <h1 className="text-sm text-text-svag">Rummet är borttaget.</h1>
      <Link
        href="/plan?flik=rum"
        replace
        className="flex min-h-[44px] items-center text-sm font-medium text-terra"
      >
        Till Plan
      </Link>
    </main>
  );
}
