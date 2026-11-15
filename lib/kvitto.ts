// Kort bekräftelse efter en handling (Nielsen H1): sorteringen, Markera klar,
// sparad tidslinjepost och skapad syssla. Ligger utanför React så att den
// överlever sidbytet (sorteringen landar i Plan, Ny syssla går tillbaka till
// Kalender). Visas av components/ui/Kvitto.tsx i huvudlayouten.

export type KvittoMeddelande = { id: number; text: string };

let aktuellt: KvittoMeddelande | null = null;
let nastaId = 1;
const lyssnare = new Set<() => void>();

function meddela() {
  lyssnare.forEach((l) => l());
}

export function visaKvitto(text: string) {
  aktuellt = { id: nastaId++, text };
  meddela();
}

export function stangKvitto(id: number) {
  if (aktuellt?.id !== id) return;
  aktuellt = null;
  meddela();
}

export function prenumereraPaKvitto(l: () => void) {
  lyssnare.add(l);
  return () => {
    lyssnare.delete(l);
  };
}

export const hamtaKvitto = () => aktuellt;
export const hamtaKvittoPaServern = () => null;
