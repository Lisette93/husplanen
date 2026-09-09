import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Röst — appens ton: förslag, väntan, argument mot fakta. Mörk yta, ljus text. */
export function Rost({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-papper bg-mork p-4 text-bakgrund", className)}
      {...props}
    />
  );
}
