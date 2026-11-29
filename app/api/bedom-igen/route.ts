// RITE-omgång 2 — "Berätta mer" i uppgiftsdetaljen. Tar emot en åtgärd och
// svaret på dess följdfråga och ber Claude Haiku 5.5 bedöma just den åtgärden
// på nytt: prioritet, motivering, tid och kostnad. Samma regler som
// sorteringen (lib/ai/prompt.ts). Nyckeln läses bara här, aldrig i klientkod.
import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import { rensaIntervall } from "@/lib/kostnad";
import { bedomIgenPrompt } from "@/lib/ai/prompt";

const MAX_SVAR = 500;

const BedomningSchema = z.object({
  prioritet: z.enum(["Prio 1", "Prio 2", "Prio 3"]),
  insats: z.enum(["Liten insats", "Medel insats", "Stor insats"]),
  tidsuppskattning: z
    .string()
    .describe("Kort tidsangivelse på svenska, t.ex. '30 min', '2–3 timmar' eller 'En dag'."),
  motivering: z.string().describe("En mening på svenska som förklarar bedömningen utifrån svaret."),
  kostnadMin: z.number().int().describe("Lägsta rimliga kostnad i svenska kronor."),
  kostnadMax: z.number().int().describe("Högsta rimliga kostnad i svenska kronor."),
});

const text = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Ogiltig förfrågan." }, { status: 400 });
  }

  const rubrik = text(body.rubrik);
  const foljdfraga = text(body.foljdfraga);
  const svar = typeof body.svar === "string" ? body.svar.trim() : "";
  if (!rubrik || !foljdfraga) {
    return NextResponse.json({ ok: false, error: "Åtgärden saknar en följdfråga." }, { status: 400 });
  }
  if (!svar) {
    return NextResponse.json({ ok: false, error: "Skriv ett svar först." }, { status: 400 });
  }
  if (svar.length > MAX_SVAR) {
    return NextResponse.json({ ok: false, error: `Svaret är för långt (max ${MAX_SVAR} tecken).` }, { status: 400 });
  }

  const kostnad =
    typeof body.kostnadMin === "number" && typeof body.kostnadMax === "number"
      ? `${body.kostnadMin}–${body.kostnadMax} kr`
      : "ingen uppskattning";
  const underlag = [
    `Åtgärd: ${rubrik}`,
    `Rum: ${text(body.rum) || "okänt"}`,
    `Nuvarande bedömning: ${text(body.prioritet)}, ${text(body.insats)}, ${text(body.tidsuppskattning)}, ${kostnad}`,
    `Nuvarande motivering: ${text(body.motivering)}`,
    `Följdfråga: ${foljdfraga}`,
    `Svar från hushållet: ${svar}`,
  ].join("\n");

  // Samma gränser som sorteringen (app/api/parse-dump): en enda åtgärd går fort.
  const client = new Anthropic({ timeout: 40_000, maxRetries: 0 });

  try {
    const response = await client.messages.parse({
      model: "claude-haiku-5-5",
      max_tokens: 4096,
      system: bedomIgenPrompt(),
      messages: [{ role: "user", content: underlag }],
      output_config: { effort: "medium", format: zodOutputFormat(BedomningSchema) },
    });

    if (!response.parsed_output) {
      return NextResponse.json({ ok: false, error: "Kunde inte tolka svaret från modellen." }, { status: 502 });
    }
    const { kostnadMin, kostnadMax, ...bedomning } = response.parsed_output;
    return NextResponse.json({
      ok: true,
      bedomning: { ...bedomning, uppskattadKostnad: rensaIntervall(kostnadMin, kostnadMax) ?? undefined },
    });
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) {
      console.error("bedom-igen: ogiltig eller saknad API-nyckel", error);
      return NextResponse.json({ ok: false, error: "Serverkonfigurationen saknar en giltig API-nyckel." }, { status: 500 });
    }
    if (error instanceof Anthropic.RateLimitError) {
      return NextResponse.json(
        { ok: false, error: "För många förfrågningar just nu — försök igen om en liten stund." },
        { status: 429 },
      );
    }
    if (error instanceof Anthropic.APIConnectionTimeoutError) {
      return NextResponse.json({ ok: false, error: "Det tog för lång tid. Kontrollera uppkopplingen och försök igen." }, { status: 504 });
    }
    if (error instanceof Anthropic.APIError) {
      console.error("bedom-igen: API-fel", error);
      return NextResponse.json({ ok: false, error: "Kunde inte nå modellen just nu." }, { status: 502 });
    }
    console.error("bedom-igen: okänt fel", error);
    return NextResponse.json({ ok: false, error: "Något gick fel." }, { status: 500 });
  }
}
