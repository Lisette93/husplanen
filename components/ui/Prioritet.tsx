import { cn } from "@/lib/cn";
import type { Prioritet } from "@/lib/types";

const PUNKTFARG: Record<Prioritet, string> = {
  "Gör snart": "bg-snart-punkt",
  "Planera in": "bg-planera-punkt",
  "Kan vänta": "bg-vanta-punkt",
};

/**
 * Färgkoderna för prioritet. Färgen bär aldrig betydelsen ensam (BYGGREGLER):
 * punkten är dekorativ och står alltid under en rubrik eller bredvid en text
 * som säger prioriteten.
 */
export function PrioritetPunkt({ prioritet, className }: { prioritet: Prioritet; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("h-[9px] w-[9px] shrink-0 rounded-pill", PUNKTFARG[prioritet], className)}
    />
  );
}
