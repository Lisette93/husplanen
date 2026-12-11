import { cn } from "@/lib/cn";

type StegindikatorProps = {
  /** Vilket av de fyra onboarding-stegen (17 · 18 · 19 · 3) som visas nu. 5 = alla klara (avslutsskärmen). */
  aktivtSteg: 1 | 2 | 3 | 4 | 5;
  className?: string;
};

/** De fyra 3px-banden överst på varje onboarding-skärm. Klara steg = grön, nuvarande = terra. */
export function Stegindikator({ aktivtSteg, className }: StegindikatorProps) {
  return (
    <div className={cn("flex gap-1.5", className)}>
      {([1, 2, 3, 4] as const).map((steg) => (
        <span
          key={steg}
          className={cn(
            "h-[3px] flex-1 rounded-[2px]",
            steg < aktivtSteg ? "bg-gron" : steg === aktivtSteg ? "bg-terra" : "bg-ram",
          )}
        />
      ))}
    </div>
  );
}
