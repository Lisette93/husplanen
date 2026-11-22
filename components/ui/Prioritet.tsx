import { cn } from "@/lib/cn";
import type { Prioritet } from "@/lib/types";

/**
 * Färgkoderna för prioritet. Färgen bär aldrig betydelsen ensam (BYGGREGLER):
 * punkten är dekorativ och står alltid bredvid etiketten eller texten.
 */
export function PrioritetPunkt({ prioritet, className }: { prioritet: Prioritet; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "h-[9px] w-[9px] shrink-0 rounded-pill",
        prioritet === "Gör snart" ? "bg-snart-punkt" : "bg-vanta-punkt",
        className,
      )}
    />
  );
}

export function PrioritetEtikett({ prioritet, className }: { prioritet: Prioritet; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill px-2 py-0.5 text-[11px] font-medium",
        prioritet === "Gör snart" ? "bg-snart-yta text-snart-text" : "bg-vanta-yta text-vanta-text",
        className,
      )}
    >
      {prioritet}
    </span>
  );
}
