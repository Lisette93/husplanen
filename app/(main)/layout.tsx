import type { ReactNode } from "react";
import { BottomNav } from "@/components/nav/BottomNav";

export default function HuvudLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 justify-center bg-ram-ljus">
      <div className="flex w-full max-w-[390px] flex-col bg-bakgrund">
        {children}
        <BottomNav />
      </div>
    </div>
  );
}
