// Förslagschippen i onboardingens dumpsteg ("Vanligt i en villa från …"):
// vanliga sysslor utifrån hustyp och byggår. Vid "Vet inte" på byggår används
// mittspannet 1975–2000. En lägenhet har samma förslag oavsett byggår.
import type { HusProfil } from "./hemStore";

type Spann = "fore1975" | "1975-2000" | "efter2000";

const VILLA: Record<Spann, string[]> = {
  fore1975: ["Kolla dränering", "Se över elcentralen", "Rensa hängrännor"],
  "1975-2000": ["Kolla dränering", "Serva värmepumpen", "Rensa hängrännor"],
  efter2000: ["Serva värmepumpen", "Rensa hängrännor", "Byta ventilationsfilter"],
};

const RADHUS: Record<Spann, string[]> = {
  fore1975: ["Se över elcentralen", "Rensa hängrännor", "Byta ventilationsfilter"],
  "1975-2000": ["Rensa hängrännor", "Byta ventilationsfilter", "Kolla brandvarnaren"],
  efter2000: ["Byta ventilationsfilter", "Kolla brandvarnaren", "Rensa golvbrunnen"],
};

const LAGENHET = ["Rensa golvbrunnen", "Byta filter i köksfläkten", "Kolla brandvarnaren"];

function spannFor(byggar: number | undefined): Spann {
  if (!byggar) return "1975-2000";
  if (byggar < 1975) return "fore1975";
  return byggar <= 2000 ? "1975-2000" : "efter2000";
}

export function dumpChips(hus: HusProfil): string[] {
  if (hus.bostadstyp === "lagenhet") return LAGENHET;
  return (hus.bostadstyp === "radhus" ? RADHUS : VILLA)[spannFor(hus.byggar)];
}
