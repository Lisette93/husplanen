import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type PillProps = HTMLAttributes<HTMLSpanElement> & {
  /**
   * neutral = antal/status (t.ex. rumslistans antalspill)
   * outline = val, obekräftat (t.ex. chips i onboarding)
   * outline-gron = bekräftat sakförhållande (t.ex. garantipill)
   * fylld-gron = valt/aktivt (t.ex. vald bostadstyp)
   */
  variant?: "neutral" | "outline" | "outline-gron" | "fylld-gron";
};

export function Pill({ variant = "neutral", className, ...props }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-pill px-4 text-sm",
        variant === "neutral" && "min-h-0 bg-ram-ljus px-[10px] py-[5px] text-[11px] font-medium text-text",
        variant === "outline" && "border-[1.5px] border-ram-stark bg-transparent text-text",
        variant === "outline-gron" && "border-[1.5px] border-gron bg-transparent text-gron",
        variant === "fylld-gron" && "bg-gron font-medium text-bakgrund",
        className,
      )}
      {...props}
    />
  );
}
