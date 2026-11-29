// Testar följdfrågan och "Bedöm igen" genom appens egna endpoints (kräver att
// `npm run dev` körs): sorterar en text, tar åtgärdens följdfråga och svarar,
// och kontrollerar att den nya bedömningen får väntad prioritet.
//
// Kör från projektroten:
//   node tests/ai/foljdfraga/testa.mjs [--bas=http://localhost:3000]
// Varje körning gör två riktiga AI-anrop (under ett öre med Haiku).
// Resultatet skrivs till resultat-<datum>.json bredvid skriptet.
import fs from "node:fs";

const arg = (namn) => process.argv.find((a) => a.startsWith(`--${namn}=`))?.split("=")[1];
const BAS = arg("bas") ?? "http://localhost:3000";

const RUM = [
  { id: "hall", namn: "Hall" }, { id: "kok", namn: "Kök" }, { id: "badrum", namn: "Badrum" },
  { id: "sovrum", namn: "Sovrum" }, { id: "fasad", namn: "Fasad" },
];

const FALL = [
  { text: "byt lås till ytterdörren", svar: "alla nycklar är borta", vantat: "Prio 1" },
];

async function post(sokvag, body) {
  const r = await fetch(`${BAS}${sokvag}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await r.json();
  if (!data.ok) throw new Error(`${sokvag}: ${r.status} ${data.error}`);
  return data;
}

const resultat = [];
for (const fall of FALL) {
  const { forslag } = await post("/api/parse-dump", { text: fall.text, rum: RUM });
  const forst = forslag[0];
  console.log(`\nText: "${fall.text}"`);
  console.log(`Sortering: ${forst.prioritet} · ${forst.rubrik} · ${forst.tidsuppskattning} · ` +
    `${forst.uppskattadKostnad?.min}–${forst.uppskattadKostnad?.max} kr`);
  console.log(`  Motivering: ${forst.motivering}`);
  console.log(`  Följdfråga: ${forst.foljdfraga ?? "(ingen)"}`);

  const { bedomning } = await post("/api/bedom-igen", {
    rubrik: forst.rubrik,
    rum: RUM.find((r) => r.id === forst.rumId)?.namn,
    prioritet: forst.prioritet,
    insats: forst.insats,
    tidsuppskattning: forst.tidsuppskattning,
    motivering: forst.motivering,
    kostnadMin: forst.uppskattadKostnad?.min,
    kostnadMax: forst.uppskattadKostnad?.max,
    // Ger modellen ingen fråga används en allmän, så att omvärderingen ändå testas.
    foljdfraga: forst.foljdfraga ?? "Berätta mer om läget",
    svar: fall.svar,
  });
  const ok = bedomning.prioritet === fall.vantat;
  console.log(`Svar: "${fall.svar}"`);
  console.log(`Bedömd igen: ${bedomning.prioritet}${ok ? " ✓" : ` ✗ (väntat ${fall.vantat})`} · ` +
    `${bedomning.tidsuppskattning} · ${bedomning.uppskattadKostnad?.min}–${bedomning.uppskattadKostnad?.max} kr`);
  console.log(`  Motivering: ${bedomning.motivering}`);
  resultat.push({ ...fall, sortering: forst, bedomning, ok });
}

const datum = new Date().toISOString().slice(0, 10);
fs.writeFileSync(new URL(`resultat-${datum}.json`, import.meta.url), JSON.stringify(resultat, null, 2));
if (resultat.some((r) => !r.ok)) process.exitCode = 1;
