"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import {
  HemIkon,
  PlanIkon,
  TidslinjeIkon,
  KalenderIkon,
} from "@/components/icons/VinjettIkoner";

const FLIKAR = [
  { href: "/", etikett: "Hem", Ikon: HemIkon },
  { href: "/plan", etikett: "Plan", Ikon: PlanIkon },
  { href: "/kalender", etikett: "Kalender", Ikon: KalenderIkon },
  { href: "/tidslinje", etikett: "Tidslinje", Ikon: TidslinjeIkon },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="sticky bottom-0 flex justify-between border-t border-ram-ljus bg-bakgrund pt-4"
      aria-label="Huvudnavigering"
    >
      {FLIKAR.map(({ href, etikett, Ikon }) => {
        const aktiv = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={aktiv ? "page" : undefined}
            className={cn(
              // Delar bredden lika i stället för fasta 66 px, så att "Tidslinje" får plats även
              // med förstorad text på en smal skärm.
              "flex min-h-12 min-w-0 flex-1 flex-col items-center justify-center gap-1 text-center",
              aktiv ? "font-medium text-gron" : "text-text-svag",
            )}
          >
            <Ikon />
            <span className="text-[10px]">{etikett}</span>
          </Link>
        );
      })}
    </nav>
  );
}
