/**
 * Om onboardingen är genomgången, sparat i localStorage. Hem skickar annars
 * till /onboarding. /aterstall rensar det mellan testpersonerna.
 *
 * localStorage kan saknas eller kasta (privat läge, blockerad lagring); då
 * räknas onboardingen som klar, så att ingen fastnar i en loop tillbaka dit.
 */
const NYCKEL = "husplanen.onboardingKlar";

export function arOnboardingKlar(): boolean {
  try {
    return window.localStorage.getItem(NYCKEL) === "1";
  } catch {
    return true;
  }
}

export function markeraOnboardingKlar() {
  try {
    window.localStorage.setItem(NYCKEL, "1");
  } catch {
    // Utan lagring visas onboardingen inte igen ändå (se arOnboardingKlar).
  }
}
