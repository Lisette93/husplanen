import type { RumsTyp } from "@/lib/types";
import { cn } from "@/lib/cn";

/**
 * Vilken fil i public/ikoner/rum ett rum visas med. Rumstypen styr, men några
 * vanliga rum har egna ikoner som väljs på namnet (Tvättstuga, Källare, Tak,
 * Fasad) — bara visning, rumstypen i datan är densamma.
 */
function ikonFil(typ: RumsTyp, namn?: string): string {
  const n = namn?.toLowerCase() ?? "";
  if (n.startsWith("tvätt")) return "tvattstuga";
  if (n.startsWith("källare")) return "kallare";
  if (n.startsWith("tak")) return "tak";
  if (n.startsWith("fasad")) return "fasad";
  if (typ === "annat") return "ovrigt";
  return typ;
}

/** Färgad rumsikon. Dekorativ: namnet bredvid bär betydelsen, så alt är tomt. */
export function RumTypIkon({
  typ,
  namn,
  size = 24,
  className,
}: {
  typ: RumsTyp;
  namn?: string;
  size?: number;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- små statiska SVG:er, ingen bildoptimering behövs
    <img
      src={`/ikoner/rum/${ikonFil(typ, namn)}.svg`}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
    />
  );
}
