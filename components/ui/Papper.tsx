import type { ButtonHTMLAttributes, HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type PapperProps = (HTMLAttributes<HTMLDivElement> | ButtonHTMLAttributes<HTMLButtonElement>) & {
  /** streckad = föreslaget, inte bekräftat än (BYGGREGLER §2, regel 2) */
  variant?: "solid" | "streckad";
  /** "button" när hela kortet/raden är klickbart (BYGGREGLER §5: aldrig div med onClick). */
  as?: "div" | "button";
};

export function Papper({ variant = "solid", as = "div", className, ...props }: PapperProps) {
  const classes = cn(
    "rounded-papper px-4 py-[14px]",
    variant === "solid" && "border border-ram bg-papper",
    variant === "streckad" && "border-[1.5px] border-dashed border-streckad bg-[rgba(253,250,246,.4)]",
    className,
  );

  if (as === "button") {
    return <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)} />;
  }
  return <div className={classes} {...(props as HTMLAttributes<HTMLDivElement>)} />;
}
