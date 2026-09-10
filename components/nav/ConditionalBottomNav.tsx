"use client";

import { usePathname } from "next/navigation";
import { BottomNav } from "./BottomNav";

const FLIK_ROTTER = new Set(["/", "/plan", "/tidslinje", "/kalender"]);

/**
 * Bottennavigeringen hör bara hemma på de fyra huvudflikarna — inte på
 * skärmar man drillar ner till (uppgiftsdetalj, rumsdetalj, formulär), där
 * designfilerna genomgående saknar den.
 */
export function ConditionalBottomNav() {
  const pathname = usePathname();
  if (!FLIK_ROTTER.has(pathname)) return null;
  return <BottomNav />;
}
