// Tre prioritetsnivåer, i den ordning de visas i Plan och väljs i dialogerna.
import type { Prioritet } from "./types";

export const PRIORITETER: Prioritet[] = ["Gör snart", "Planera in", "Kan vänta"];

/** Sorteringsvikt: det som brådskar först. */
export const PRIORITETSVIKT: Record<Prioritet, number> = { "Gör snart": 0, "Planera in": 1, "Kan vänta": 2 };

/** En mening om vad nivån betyder — Ändra-dialogen och AI-promptens definition hänger ihop. */
export const PRIORITETSBESKRIVNING: Record<Prioritet, string> = {
  "Gör snart": "Risk för skada eller behövs i vardagen.",
  "Planera in": "Bör göras inom några månader, men är inte akut.",
  "Kan vänta": "Inget som blir värre av att vänta.",
};
