import type { ButtonHTMLAttributes, Ref } from "react";
import { cn } from "@/lib/cn";

type BeslutProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primar" | "sekundar";
  ref?: Ref<HTMLButtonElement>;
};

/** Beslut — knapp, val, bekräftelse. Fylld grön = primär, transparent = sekundär. */
export function Beslut({ variant = "primar", className, ...props }: BeslutProps) {
  return (
    <button
      className={cn(
        "min-h-[44px] rounded-beslut px-4 text-sm font-medium outline-offset-2 outline-terra focus-visible:outline-[3px]",
        variant === "primar" && "bg-gron text-bakgrund",
        variant === "sekundar" && "border-[1.5px] border-streckad bg-transparent font-normal text-text",
        className,
      )}
      {...props}
    />
  );
}
