"use client";

import { Fack } from "@/components/ui/Fack";
import { Checkbox } from "@/components/ui/Checkbox";
import { getPerson } from "@/lib/data";
import { useRumData } from "@/lib/RumDataContext";
import type { Syssla, Upprepning } from "@/lib/types";

const UPPREPNING_TEXT: Record<Upprepning, string> = {
  "varje-vecka": "varje vecka",
  "varannan-vecka": "varannan vecka",
  "varje-manad": "varje månad",
};

/**
 * Ett tillfälle av en återkommande syssla — i Kalenders agenda och bland dagens
 * sysslor på Hem. Varje tillfälle bockas av för sig; "klart" står i text, inte
 * bara som bock (BYGGREGLER: aldrig färg eller form som enda bärare).
 */
export function SysslaRad({ syssla, datum }: { syssla: Syssla; datum: string }) {
  const { vaxlaTillfalle } = useRumData();
  const vem = syssla.personId ? getPerson(syssla.personId)?.namn : undefined;
  const klar = syssla.avbockade.includes(datum);
  return (
    <Fack className="mb-2 py-1">
      <Checkbox
        label={syssla.titel}
        description={`${vem ?? "Ingen särskild"} · ${UPPREPNING_TEXT[syssla.upprepning]}${klar ? " · klart" : ""}`}
        checked={klar}
        onChange={() => vaxlaTillfalle(syssla.id, datum)}
      />
    </Fack>
  );
}
