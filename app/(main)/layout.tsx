import type { ReactNode } from "react";
import { ConditionalBottomNav } from "@/components/nav/ConditionalBottomNav";
import { RumDataProvider } from "@/lib/RumDataContext";

export default function HuvudLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 justify-center bg-ram-ljus">
      <div className="flex w-full max-w-[390px] flex-col bg-bakgrund">
        <RumDataProvider>
          {children}
          <ConditionalBottomNav />
        </RumDataProvider>
      </div>
    </div>
  );
}
