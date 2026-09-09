import type { ReactNode } from "react";
import { BottomNav } from "@/components/nav/BottomNav";

export default function HuvudLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full flex-1 flex-col">
      {children}
      <BottomNav />
    </div>
  );
}
