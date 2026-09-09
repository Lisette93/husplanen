import { cn } from "@/lib/cn";

type AvatarProps = {
  initial: string;
  farg: string;
  storlek?: number;
  className?: string;
};

/** Cirkel med initial, färgad per person (eller mörk för Husplanen självt). */
export function Avatar({ initial, farg, storlek = 22, className }: AvatarProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-pill text-[10px] font-bold text-papper",
        className,
      )}
      style={{ width: storlek, height: storlek, background: farg }}
    >
      {initial}
    </span>
  );
}
