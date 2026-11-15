import type { ReactNode } from "react";
import { ConditionalBottomNav } from "@/components/nav/ConditionalBottomNav";
import { FokusVidSkarmbyte } from "@/components/a11y/FokusVidSkarmbyte";
import { AppHistorik } from "@/components/nav/AppHistorik";
import { AterstallVidReset } from "@/components/nav/AterstallVidReset";
import { Kvitto } from "@/components/ui/Kvitto";
import { RumDataProvider } from "@/lib/RumDataContext";

export default function HuvudLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 justify-center bg-ram-ljus">
      {/* Ingen transform här: den gjorde ramen till containing block för fixed-element, så
          FAB och dialoger hamnade längst ner i sidans innehåll i stället för på skärmen (QA-02).
          Fixed-element håller sig själva inom 390px-ramen (se Dialog och Tidslinjens FAB). */}
      <div className="flex w-full max-w-[390px] flex-col bg-bakgrund">
        <AterstallVidReset />
        <RumDataProvider>
          <FokusVidSkarmbyte />
          <AppHistorik />
          {children}
          <ConditionalBottomNav />
          <Kvitto />
        </RumDataProvider>
      </div>
    </div>
  );
}
