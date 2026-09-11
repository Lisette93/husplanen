import type { ReactNode } from "react";
import { ConditionalBottomNav } from "@/components/nav/ConditionalBottomNav";
import { FokusVidSkarmbyte } from "@/components/a11y/FokusVidSkarmbyte";
import { RumDataProvider } from "@/lib/RumDataContext";

export default function HuvudLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 justify-center bg-ram-ljus">
      {/* transform gör den här ramen till containing block för fixed-positionerade barn
          (t.ex. Tidslinjens FAB), så de hamnar i den centrerade 390px-ramen och inte i hela viewporten. */}
      <div className="flex w-full max-w-[390px] flex-col bg-bakgrund [transform:translateZ(0)]">
        <RumDataProvider>
          <FokusVidSkarmbyte />
          {children}
          <ConditionalBottomNav />
        </RumDataProvider>
      </div>
    </div>
  );
}
