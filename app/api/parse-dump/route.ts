// Steg 9.5 — ersätter den fasta stubben i lib/dumpStub.ts (borttagen). Tar
// emot fritexten från skärm 3, ber Claude Haiku 5.5 dela upp den i uppgifter och
// gissa rum/prioritet (tre nivåer), och validerar svaret innan det går vidare till
// väntan/sorterings-skärmen (skärm 4). Nyckeln (.env.local) läses bara här,
// aldrig i klientkod.
import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import { rensaIntervall } from "@/lib/kostnad";
import { sorteringsprompt } from "@/lib/ai/prompt";

const MAX_TEXT_LENGTH = 2000;

const ForslagSchema = z.object({
  rubrik: z.string().describe("Kort rubrik på svenska, t.ex. 'Byt packning i kranen'."),
  rumId: z.string().describe("Id för rummet uppgiften hör till — måste vara ett av de angivna rum-id:na."),
  prioritet: z.enum(["Prio 1", "Prio 2", "Prio 3"]),
  insats: z.enum(["Liten insats", "Medel insats", "Stor insats"]),
  tidsuppskattning: z
    .string()
    .describe("Kort tidsangivelse på svenska, t.ex. '30 min', '2–3 timmar' eller 'En dag'."),
  motivering: z
    .string()
    .describe("En till två meningar på svenska som förklarar varför uppgiften är värd att göra."),
  kostnadMin: z.number().int().describe("Lägsta rimliga kostnad i svenska kronor, t.ex. 500."),
  kostnadMax: z.number().int().describe("Högsta rimliga kostnad i svenska kronor, t.ex. 1500."),
  foljdfraga: z
    .string()
    .describe("Kort följdfråga när svaret kan ändra prioriteten, t.ex. 'Läcker det in just nu?'. Tom sträng annars."),
});

const SvarSchema = z.object({
  forslag: z.array(ForslagSchema),
});

type Rum = { id: string; namn: string };

function parseRum(input: unknown): Rum[] {
  if (!Array.isArray(input)) return [];
  return input.filter((r): r is Rum => {
    return (
      typeof r === "object" &&
      r !== null &&
      typeof (r as { id?: unknown }).id === "string" &&
      typeof (r as { namn?: unknown }).namn === "string"
    );
  });
}

export async function POST(request: Request) {
  let body: { text?: unknown; rum?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Ogiltig förfrågan." }, { status: 400 });
  }

  const text = typeof body.text === "string" ? body.text.trim() : "";
  const rum = parseRum(body.rum);

  if (!text) {
    return NextResponse.json({ ok: false, error: "Ingen text att sortera." }, { status: 400 });
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return NextResponse.json(
      { ok: false, error: `Texten är för lång (max ${MAX_TEXT_LENGTH} tecken).` },
      { status: 400 },
    );
  }
  if (rum.length === 0) {
    return NextResponse.json({ ok: false, error: "Inga rum att välja mellan." }, { status: 400 });
  }

  // Standard är 10 min + 2 omförsök — för länge för en väntskärm (QA-15). En dump nära
  // MAX_TEXT_LENGTH tar runt 20 s med Haiku 5.5 (tests/ai/modelljamforelse), så 40 s ger
  // marginal; inget omförsök, eftersom ett andra försök skulle dubbla väntan. Håll gränsen
  // under klientens (lib/parseDump.ts) så användaren får serverns meddelande.
  const client = new Anthropic({ timeout: 40_000, maxRetries: 0 });
  const rumlista = rum.map((r) => `${r.id}: ${r.namn}`).join("\n");

  try {
    const response = await client.messages.parse({
      model: "claude-haiku-5-5",
      // Haiku 5.5 tänker som standard och tänkandet räknas mot max_tokens — ge plats för
      // långa dumpar (2000 tecken) och sätt effort uttryckligen i stället för att lita på
      // modellens standard.
      max_tokens: 8192,
      system: sorteringsprompt(rumlista),
      messages: [{ role: "user", content: text }],
      output_config: { effort: "medium", format: zodOutputFormat(SvarSchema) },
    });

    if (!response.parsed_output) {
      return NextResponse.json({ ok: false, error: "Kunde inte tolka svaret från modellen." }, { status: 502 });
    }

    const rumIds = new Set(rum.map((r) => r.id));
    const forslag = response.parsed_output.forslag.map(({ kostnadMin, kostnadMax, foljdfraga, ...f }) => ({
      ...f,
      foljdfraga: foljdfraga.trim() || undefined,
      rumId: rumIds.has(f.rumId) ? f.rumId : rum[0].id,
      traffatRum: rumIds.has(f.rumId),
      uppskattadKostnad: rensaIntervall(kostnadMin, kostnadMax) ?? undefined,
    }));

    return NextResponse.json({ ok: true, forslag });
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) {
      console.error("parse-dump: ogiltig eller saknad API-nyckel", error);
      return NextResponse.json({ ok: false, error: "Serverkonfigurationen saknar en giltig API-nyckel." }, { status: 500 });
    }
    if (error instanceof Anthropic.RateLimitError) {
      return NextResponse.json(
        { ok: false, error: "För många förfrågningar just nu — försök igen om en liten stund." },
        { status: 429 },
      );
    }
    if (error instanceof Anthropic.APIConnectionTimeoutError) {
      return NextResponse.json({ ok: false, error: "Det tog för lång tid att sortera. Kontrollera uppkopplingen och försök igen." }, { status: 504 });
    }
    if (error instanceof Anthropic.APIError) {
      console.error("parse-dump: API-fel", error);
      return NextResponse.json({ ok: false, error: "Kunde inte nå modellen just nu." }, { status: 502 });
    }
    console.error("parse-dump: okänt fel", error);
    return NextResponse.json({ ok: false, error: "Något gick fel." }, { status: 500 });
  }
}
