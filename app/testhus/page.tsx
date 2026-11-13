import type { Metadata } from "next";
import { Testhus } from "./Testhus";

/**
 * Laddar ett färdigt hushåll för användartesterna. Länkas inte från
 * gränssnittet — skriv /testhus i adressfältet (?namn=Eva&med=Johan sätter
 * testpersonens och partnerns namn).
 */
export const metadata: Metadata = {
  title: "Husplanen",
  robots: { index: false, follow: false },
};

export default function TesthusPage() {
  return <Testhus />;
}
