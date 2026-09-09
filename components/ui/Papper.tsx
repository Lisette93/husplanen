import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type PapperProps = HTMLAttributes<HTMLDivElement> & {
  /** streckad = föreslaget, inte bekräftat än (BYGGREGLER §2, regel 2) */
  variant?: "solid" | "streckad";
};

export function Papper({ variant = "solid", className, ...props }: PapperProps) {
  return (
    <div
      className={cn(
        "rounded-papper px-4 py-[14px]",
        variant === "solid" && "border border-ram bg-papper",
        variant === "streckad" && "border-[1.5px] border-dashed border-streckad bg-[rgba(253,250,246,.4)]",
        className,
      )}
      {...props}
    />
  );
}
