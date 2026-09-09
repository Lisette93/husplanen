import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type FackProps = HTMLAttributes<HTMLDivElement> & {
  /** streckad = föreslaget, inte bekräftat än (BYGGREGLER §2, regel 2) */
  variant?: "solid" | "streckad";
};

export function Fack({ variant = "solid", className, ...props }: FackProps) {
  return (
    <div
      className={cn(
        "flex min-h-[56px] items-center gap-3 rounded-fack px-[14px]",
        variant === "solid" && "border border-ram-ljus bg-papper",
        variant === "streckad" && "border-[1.5px] border-dashed border-streckad bg-papper",
        className,
      )}
      {...props}
    />
  );
}
