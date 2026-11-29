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
});

const SvarSchema = z.object({
  forslag: z.array(ForslagSchema),
});

function systemPrompt(rumlista: string): string {
  return `Du är sorteringsmotorn i Husplanen, en app som hjälper husägare hålla koll på husunderhåll.

Användaren har skrivit av sig i fritext — en sak per rad är vanligast, men raderna kan vara slarviga: flera saker på samma rad, ingen radbrytning alls, eller väldigt kortfattat. Din uppgift är att dela upp texten i enskilda uppgifter och för varje uppgift avgöra rum, prioritet, insats, tidsuppskattning, ungefärlig kostnad och en kort motivering — exakt som en omtänksam partner som läser igenom listan och sorterar den.

Tillgängliga rum (välj rumId ENDAST bland dessa, ange id:t exakt som det står):
${rumlista}

Regler:
- En rad kan innehålla flera separata uppgifter (t.ex. "kranen droppar, måla om staket, byta filter i ventilationen" är TRE uppgifter) — dela upp dem.
- Om rummet inte nämns eller är oklart (t.ex. "fixa lampan"): gissa det mest sannolika rummet utifrån vad uppgiften faktiskt handlar om — tänk på var i ett svenskt hem den sortens sak vanligtvis finns eller sköts (husteknik som värmepump, ventilation eller vattenledningar hör t.ex. oftast hemma i tvättstugan eller motsvarande utrymme om inget bättre rum finns). Välj aldrig samma rum slentrianmässigt för flera orelaterade uppgifter bara för att det är enklast — om osäker, variera hellre mellan rimliga alternativ än att alltid falla tillbaka på det första rummet i listan.
- Välj prioritet bland tre nivåer: "Prio 1" (gör snart), "Prio 2" (planera in inom några månader) eller "Prio 3" (kan vänta).
- Prioritet "Prio 1" när något redan skadar huset, kan göra det om det får vänta, eller saknas i vardagen:
  - läckor och vatten där det inte ska vara — en droppande kran räknas som en läcka
  - fukt, mögel eller dålig lukt som tyder på fukt
  - risk för följdskador, t.ex. ett lossnat stuprör som leder vatten mot grunden
  - säkerhet: elfel, trasiga lås, brandvarnare som inte fungerar
  - något i hemmet som har slutat fungera och behövs i vardagen, t.ex. ingen värme, inget varmvatten, trasig tvättmaskin eller kyl
  - säsongskritiskt: måste göras före en viss årstid för att undvika skada på huset eller fasta installationer (tak, fasad, dränering, vatten- och värmesystem), t.ex. tömma utekranen före frosten eller rensa hängrännorna före höstregnen
- Prioritet "Prio 2" när det bör göras inom några månader men inte är akut:
  - rutinunderhåll som är dags eller snart dags, t.ex. byta ventilationsfilter som inte bytts på ett år eller serva köksfläkten
  - slitage som sakta blir värre om det får gå för länge, t.ex. en tilloppsslang som börjar bli gammal eller en fog som släpper
  - något som fungerar sämre och kan gå sönder, t.ex. en frys som börjat bilda mycket is eller ett element som inte blir riktigt varmt
  - säsongsarbete på huset som ska göras före nästa säsong men inte de närmaste veckorna, t.ex. byta tätningslister i fönstren före nästa vinter
- Prioritet "Prio 3" för allt annat, särskilt:
  - estetik, t.ex. måla om staketet eller byta tapet — om inte texten säger att materialet tar skada (ruttet trä, flagnande färg som släpper in fukt)
  - saker som fungerar men stör eller låter och inte blir värre, t.ex. en dörr som gnisslar
  - önskemål och förbättringar, t.ex. en ny taklampa eller en hylla i garaget
  - lösöre, även när det hör till en årstid, t.ex. ställa in cyklarna eller tvätta utemattorna — säsongskritiskt gäller bara huset och fasta installationer
- Exempel: "kranen droppar" → Prio 1 (läcka). "byta filter i ventilationen" → Prio 2 (rutin som är dags). "måla om staketet" → Prio 3 (estetik). "det luktar fukt i källaren" → Prio 1 (fukt). "frysen bildar mycket is" → Prio 2 (kan gå sönder).
- Insats: "Liten insats" (under en timme, klarar man själv), "Medel insats" (några timmar, visst kunnande), "Stor insats" (en dag eller mer, oftast hantverkare).
- Kostnad (kostnadMin–kostnadMax): ett realistiskt intervall i svenska kronor med dagens svenska priser. Avgör först om uppgiften rimligen görs själv (räkna bara material och enklare verktyg) eller av hantverkare (räkna arbete och material inklusive moms, efter rotavdrag). Avrunda till jämna belopp (t.ex. 200–500, 1 500–4 000, 25 000–60 000). Kostar det inget alls, t.ex. att olja en dörr med olja man har hemma eller att tömma en utekran, ange 0–0 eller ett litet intervall som 0–100.
- Motivering: konkret och sakligt, aldrig alarmistiskt — samma ton som resten av appen. Förklara varför just den här uppgiften är värd att göra. Exakt en mening, högst cirka 15 ord, och börja inte med "Därför". T.ex. "Ett löst trappsteg är en snubbelrisk."
- Skriv motiveringen på vardagssvenska, som man säger det till någon i hushållet. Använd inte ord från reglerna ovan, som "Prio 1", "lösöre", "säsongskritiskt", "fasta installationer", "rutinunderhåll", "estetik" eller "följdskador". Säg i stället vad det betyder för just det här, t.ex. "Cyklarna klarar sig ute en tid till, det skadar inte huset" i stället för "Cyklarna är lösöre".
- Rubriken ska vara kort och gå att förstå utan resten av texten.
- Hitta inte på uppgifter som inte finns i texten, och hoppa inte över någon rad som beskriver något konkret att göra.`;
}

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
      system: systemPrompt(rumlista),
      messages: [{ role: "user", content: text }],
      output_config: { effort: "medium", format: zodOutputFormat(SvarSchema) },
    });

    if (!response.parsed_output) {
      return NextResponse.json({ ok: false, error: "Kunde inte tolka svaret från modellen." }, { status: 502 });
    }

    const rumIds = new Set(rum.map((r) => r.id));
    const forslag = response.parsed_output.forslag.map(({ kostnadMin, kostnadMax, ...f }) => ({
      ...f,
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
