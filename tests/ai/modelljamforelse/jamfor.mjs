// Jämför sorteringsmodeller för dumpflödet (app/api/parse-dump/route.ts).
//
// Kör testdumparna genom varje modell med samma systemprompt som appen (läses
// direkt ur route.ts, så jämförelsen alltid följer den aktuella prompten) och
// kontrollerar prioriteten mot promptens regel för "Gör snart".
//
// Kör från projektroten:  node tests/ai/modelljamforelse/jamfor.mjs [antal körningar]
// Läser ANTHROPIC_API_KEY från .env.local. Varje körning kostar riktiga pengar
// (under ett öre per anrop med Haiku). Rådata skrivs till resultat-<datum>.json.
import { createRequire } from "node:module";
import fs from "node:fs";

const ROOT = new URL("../../../", import.meta.url);
const require = createRequire(new URL("package.json", ROOT));
const Anthropic = require("@anthropic-ai/sdk").default ?? require("@anthropic-ai/sdk");
const { zodOutputFormat } = require("@anthropic-ai/sdk/helpers/zod");
const { z } = require("zod");

const env = fs.readFileSync(new URL(".env.local", ROOT), "utf8");
const nyckel = env.match(/^\s*ANTHROPIC_API_KEY\s*=\s*"?([^"\s]+)"?/m)?.[1];
if (nyckel) process.env.ANTHROPIC_API_KEY = nyckel;

// Systemprompten hämtas ur route.ts; schemat är en kopia av route.ts:s ForslagSchema.
const route = fs.readFileSync(new URL("app/api/parse-dump/route.ts", ROOT), "utf8");
const promptMall = route.match(/return `([\s\S]*?)`;\r?\n\}/)[1];
const systemPrompt = (rumlista) => promptMall.replace("${rumlista}", rumlista);
const ForslagSchema = z.object({
  rubrik: z.string().describe("Kort rubrik på svenska, t.ex. 'Byt packning i kranen'."),
  rumId: z.string().describe("Id för rummet uppgiften hör till — måste vara ett av de angivna rum-id:na."),
  prioritet: z.enum(["Gör snart", "Kan vänta"]),
  insats: z.enum(["Liten insats", "Medel insats", "Stor insats"]),
  tidsuppskattning: z
    .string()
    .describe("Kort tidsangivelse på svenska, t.ex. '30 min', '2–3 timmar' eller 'En dag'."),
  motivering: z
    .string()
    .describe("En till två meningar på svenska som förklarar varför uppgiften är värd att göra."),
});
const SvarSchema = z.object({ forslag: z.array(ForslagSchema) });

// Fixturens rum (lib/fixtures.ts).
const RUM = [
  ["hall", "Hall"], ["vardagsrum", "Vardagsrum"], ["kok", "Kök"], ["badrum", "Badrum"],
  ["sovrum", "Sovrum"], ["tvattstuga", "Tvättstuga"], ["tak", "Tak"], ["fasad", "Fasad"],
  ["dranering", "Dränering"], ["tradgard", "Trädgård"],
];
const rumlista = RUM.map(([id, namn]) => `${id}: ${namn}`).join("\n");

// Varje uppgift: ett mönster som känner igen den i rubriken, och prioriteten regeln kräver.
const DUMPAR = [
  {
    namn: "kort",
    text: "kranen droppar, måla om staket, byta filter i ventilationen",
    vantat: [
      { uppgift: "Kranen droppar", monster: /kran/i, prioritet: "Gör snart" },
      { uppgift: "Måla om staket", monster: /staket/i, prioritet: "Kan vänta" },
      { uppgift: "Byta ventilationsfilter", monster: /filter|ventil/i, prioritet: "Kan vänta" },
    ],
  },
  {
    namn: "lång",
    text: [
      "Det läcker in vatten genom taket vid skorstenen när det regnar ordentligt.",
      "Dräneringen på baksidan verkar inte fungera, källaren luktar fukt efter regn.",
      "Stupröret vid garaget har lossnat så vattnet rinner rakt ner mot husgrunden.",
      "Staketet mot grannen borde målas om, färgen ser trist ut.",
      "Diskmaskinen har börjat låta högt när den kör.",
    ].join("\n"),
    vantat: [
      { uppgift: "Takläcka", monster: /tak|skorsten/i, prioritet: "Gör snart" },
      { uppgift: "Dränering/fukt", monster: /dräner|fukt|källare/i, prioritet: "Gör snart" },
      { uppgift: "Stuprör", monster: /stupr/i, prioritet: "Gör snart" },
      { uppgift: "Måla om staket", monster: /staket/i, prioritet: "Kan vänta" },
      { uppgift: "Diskmaskin", monster: /disk/i, prioritet: "Kan vänta" },
    ],
  },
];

// Haiku 5.5 körs som i route.ts; Haiku 4.5 som appen körde den innan bytet
// (effort stöds inte på Haiku 4.5).
const MODELLER = [
  { model: "claude-haiku-4-5", max_tokens: 4096, output_config: {} },
  { model: "claude-haiku-5-5", max_tokens: 8192, output_config: { effort: "medium" } },
];

const KORNINGAR = Number(process.argv[2] ?? 3);
const client = new Anthropic({ timeout: 60_000, maxRetries: 1 });
const resultat = [];

for (const dump of DUMPAR) {
  for (const { model, max_tokens, output_config } of MODELLER) {
    for (let korning = 1; korning <= KORNINGAR; korning++) {
      const t0 = Date.now();
      try {
        const r = await client.messages.parse({
          model,
          max_tokens,
          system: systemPrompt(rumlista),
          messages: [{ role: "user", content: dump.text }],
          output_config: { ...output_config, format: zodOutputFormat(SvarSchema) },
        });
        const forslag = r.parsed_output?.forslag ?? [];
        const kontroll = dump.vantat.map((v) => {
          const traff = forslag.find((f) => v.monster.test(f.rubrik));
          return {
            uppgift: v.uppgift,
            vantat: v.prioritet,
            fick: traff?.prioritet ?? "saknas",
            rum: traff?.rumId ?? null,
            ok: traff?.prioritet === v.prioritet,
          };
        });
        resultat.push({
          dump: dump.namn, model, korning, ms: Date.now() - t0, stop: r.stop_reason,
          usage: r.usage, antalForslag: forslag.length, kontroll, forslag,
        });
      } catch (e) {
        resultat.push({ dump: dump.namn, model, korning, fel: `${e.constructor.name}: ${e.message}` });
      }
      process.stdout.write(".");
    }
  }
}
console.log();

const datum = new Date().toISOString().slice(0, 10);
fs.writeFileSync(new URL(`resultat-${datum}.json`, import.meta.url), JSON.stringify(resultat, null, 2));

// Sammanställning: prioritet per uppgift och körning, ✗ där regeln bryts.
for (const dump of DUMPAR) {
  console.log(`\n## Dump: ${dump.namn}`);
  for (const v of dump.vantat) {
    const celler = MODELLER.map(({ model }) =>
      resultat
        .filter((r) => r.dump === dump.namn && r.model === model)
        .map((r) => {
          if (r.fel) return "FEL";
          const k = r.kontroll.find((x) => x.uppgift === v.uppgift);
          return `${k.fick}${k.ok ? "" : " ✗"}`;
        })
        .join(" / "),
    );
    console.log(`${v.uppgift} (regel: ${v.prioritet}) | ${celler.join(" | ")}`);
  }
}
for (const { model } of MODELLER) {
  const rader = resultat.filter((r) => r.model === model && !r.fel);
  const ms = rader.map((r) => r.ms);
  const ut = rader.map((r) => r.usage.output_tokens);
  console.log(
    `\n${model}: ${rader.length} lyckade, ${Math.min(...ms)}–${Math.max(...ms)} ms, ` +
      `${Math.min(...ut)}–${Math.max(...ut)} output-tokens, stop: ${[...new Set(rader.map((r) => r.stop))].join(",")}`,
  );
}
