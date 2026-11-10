import type { Metadata } from "next";
import { Aterstall } from "./Aterstall";

/**
 * Nollställer appen mellan testpersonerna i användartesterna. Länkas inte från
 * gränssnittet — skriv /aterstall i adressfältet.
 */
export const metadata: Metadata = {
  title: "Husplanen",
  robots: { index: false, follow: false },
};

export default function AterstallPage() {
  return <Aterstall />;
}
