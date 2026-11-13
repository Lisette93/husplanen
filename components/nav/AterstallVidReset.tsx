"use client";

/**
 * ?reset på vilken sida som helst (t.ex. husplanen…/?reset) nollställer appen
 * mellan testpersonerna, samma som /aterstall. Kontrolleras när modulen laddas,
 * innan något hinner visas. Länkas inte från gränssnittet.
 */
if (typeof window !== "undefined" && new URLSearchParams(window.location.search).has("reset")) {
  window.location.replace("/aterstall");
}

export function AterstallVidReset() {
  return null;
}
