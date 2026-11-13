"use client";

import { Fack } from "@/components/ui/Fack";
import { getPerson } from "@/lib/data";
import type { Syssla, Upprepning } from "@/lib/types";

const UPPREPNING_TEXT: Record<Upprepning, string> = {
  "varje-vecka": "varje vecka",
  "varannan-vecka": "varannan vecka",
  "varje-manad": "varje månad",
};

/** Ett tillfälle av en återkommande syssla — i Kalenders agenda och bland dagens sysslor på Hem. */
export function SysslaRad({ syssla }: { syssla: Syssla; datum: string }) {
  const vem = syssla.personId ? getPerson(syssla.personId)?.namn : undefined;
  return (
    <Fack className="mb-2">
      <span className="flex-1">
        <span className="block text-sm font-medium text-mork">{syssla.titel}</span>
        <span className="block text-xs text-text-svag">
          {vem ?? "Ingen särskild"} · {UPPREPNING_TEXT[syssla.upprepning]}
        </span>
      </span>
    </Fack>
  );
}
