"use client";

import { useEffect } from "react";

/**
 * Rensar localStorage och laddar om till /onboarding. Omladdningen (inte
 * router.replace) behövs för att också tömma appens data, som bara finns i
 * minnet (RumDataContext).
 */
export function Aterstall() {
  useEffect(() => {
    try {
      window.localStorage.clear();
    } catch {
      // Ingen lagring att rensa.
    }
    window.location.replace("/onboarding");
  }, []);

  return <main className="flex flex-1 flex-col" />;
}
