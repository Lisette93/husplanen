// Tre prioritetsnivåer, i den ordning de visas i Plan och väljs i dialogerna.
import type { Prioritet } from "./types";

export const PRIORITETER: Prioritet[] = ["Prio 1", "Prio 2", "Prio 3"];

/** Sorteringsvikt: det som brådskar först. */
export const PRIORITETSVIKT: Record<Prioritet, number> = { "Prio 1": 0, "Prio 2": 1, "Prio 3": 2 };

/** En mening om vad nivån betyder — Ändra-dialogen och AI-promptens definition hänger ihop. */
export const PRIORITETSBESKRIVNING: Record<Prioritet, string> = {
  "Prio 1": "Risk för skada eller behövs i vardagen.",
  "Prio 2": "Bör göras inom några månader, men är inte akut.",
  "Prio 3": "Inget som blir värre av att vänta.",
};
