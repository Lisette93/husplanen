# Byggplan — Husplanen

## Till Claude Code: läs det här först

Beställaren bygger det här projektet **stegvis och medvetet**. Hon vill hinna förstå varje del innan nästa börjar.

**Arbeta så här:**

1. Gör **ett** steg nedan. Inte två.
2. Visa vad du gjort och förklara kort vilka filer som tillkom och varför.
3. **Stanna. Vänta på klartecken.** Gå inte vidare på eget initiativ, även om nästa steg är självklart.
4. Bygg inte "medan du är i närheten" — ingen extra polish, inga skärmar som inte tillhör steget, inga refaktoreringar av det som redan är godkänt.

Om ett steg visar sig kräva ett beslut som inte står i `DESIGN_HANDOFF.md` eller `BYGGREGLER.md`: **fråga**, gissa inte. Särskilt kring datamodellen.

Gör du ändå ett tekniskt val som inte är specificerat i DESIGN_HANDOFF/BYGGREGLER (t.ex. hur en komponent struktureras, vilket bibliotek som används för X): motivera kort varför – det ska kunna klistras in i examensarbetets beslutslogg.

Håll varje steg litet nog att gå igenom på en kvart.

---

## Steg 0 · Grund

Projektet är redan påbörjat i **Next.js** (PWA, Neon/Postgres, Vercel) — välj inte ramverk och starta inget nytt projekt. Lägg in Fraunces och DM Sans, och skriv designtokens som konstanter enligt `BYGGREGLER.md`. Inga skärmar.

**Klart när:** appen startar och visar en tom skärm i rätt bakgrundsfärg med rätt fonter.

## Steg 1 · Grammatiken som komponenter

Bygg de fem ytrollerna som återanvändbara komponenter: **Papper** (kort), **Fack** (rad), **Röst** (mörkt kort), **Beslut** (primär/sekundär knapp), samt pill, streckad variant av Papper och Fack, textfält, kryssruterad, radiorad och dialog.

Bygg dem på en demosida där alla varianter visas sida vid sida. Det är den sidan som granskas — inte en riktig skärm.

**Klart när:** grammatiken finns i kod och ser ut som i designfilerna. Radius bara 6 (kontroll) / 10 (fack) / 14 (beslut, fält) / 18 (papper, dialog) / pill.

## Steg 2 · Navigering och skalet

Bottennavigering med fyra flikar och Vinjett-ikonerna (kopiera SVG-path-datan från designfilerna). Aktivt läge byter bara färg. `aria-current` på aktiv flik. Tomma skärmar bakom varje flik.

**Klart när:** man kan byta flik, ikonerna sitter rätt och etiketterna syns.

## Steg 3 · Datamodell och exempeldata

Definiera modellen enligt `DESIGN_HANDOFF.md` — inklusive kostnad, leverantör, garantidatum, kvitto och foton på tidslinjeposter, samt rummens typ och våning och husets bostadstyp, byggårsspann, klimatzon och delningskod. Seeda med den fasta husprofilen i `BYGGREGLER.md` avsnitt 6.

Rum måste kunna räkna sina kopplade åtgärder och tidslinjeposter — det är vad blockeringen i steg 6 vilar på.

Inget UI. Bara modellen och datan, plus ett sätt att läsa den. **Databasschemat är en separat uppgift** — håll datan i minnet eller i en enkel fixtur så länge.

**Klart när:** exempeldatan finns och siffrorna stämmer med skärm 15 (28 400 + 3 400 = 31 800 kr, 3 garantier).

> **Stoppunkt.** Det här är det dyraste steget att ha fel. Gå igenom modellen noga innan steg 4.

## Steg 4 · Plan (skärm 1)

Åtgärdslistan med bekräftelsekön: streckad ram för det som väntar, heldragen för bekräftat, förslagskortets fyra fasta delar. Godkännande i klump.

**Klart när:** skärm 1 går att jämföra sida vid sida med designfilen.

## Steg 5 · Uppgiftsdetalj (skärm 2)

Med pills, tilldelningsblock, klarspråksrutan om vad man får göra, "Varför", och förarbetslistan som verkliga kryssrutor.

**Klart när:** skärm 2 stämmer, och kryssrutorna går att nå med tangentbord.

## Steg 6 · Rum (skärm 13, 14, 20, 21, 22)

Rum-fliken som rader med husprofilen överst, och rumsdetaljen med Fakta-fliken — inklusive streckade rader för okända värden och garantipillar.

Sedan formulären: nytt rum (20), redigera rum (21) och bekräftelsedialogen (22). **Blockeringslogiken är själva poängen med steget** — ett rum med kopplade åtgärder eller tidslinjeposter går inte att ta bort förrän de flyttats, och historiken följer med vid flytt.

**Klart när:** skärm 13, 14, 20, 21 och 22 stämmer, det går att skapa och ändra rum, borttagning blockeras korrekt, och dialogen fångar fokus. Historik-fliken får vara tom så länge.

## Steg 7 · Tidslinjen (skärm 15, 23, 24)

Först listvyn: sammanfattningskortet, sedan de två posttyperna med rätt prick och rätt behållare. PDF-exporten kan vara en stubbe.

Sedan de två ingångarna: dialogen efter klarmarkering (23) och det fristående "Lägg till manuellt" (24). Posttypen i 24 styr vilka fält som visas.

**Klart när:** båda posttyperna är läsbara utan färg, summan räknas från datan, en klarmarkerad uppgift kan bli en tidslinjepost, och "Hoppa över" markerar uppgiften klar ändå.

## Steg 8 · Karls vy och tilldelning (skärm 12 och 16)

Tilldela-skärmen med verkliga kryssrutor, och Karls vy med notiskortet och "Inte jag" som tar bort tilldelningen (åtgärden ligger kvar i Plan). *Uppdaterat 2026-10-22: rollmodellen är borttagen — alla i hushållet kan bekräfta och ändra rum/prioritet; tilldelning visar bara vem som gör vad.*

**Klart när:** man kan tilldela, lämna tillbaka, och se båda perspektiven.

## Steg 9 · Onboarding och dumpflödet (skärm 17, 18, 19, 3, 4, 5)

Hela onboardingen i ordning: ditt hus (17), vilka rum (18), bor ni flera (19), fritextdumpen (3), väntan/sorteringen med `aria-live` (4), och det tomma läget (5).

Varje steg ska komma förifyllt utifrån föregående. Steg 19 kräver ett val innan Nästa aktiveras — med synlig förklaring, inte bara en gråad knapp. AI-kategoriseringen bakom skärm 4 stubbas med fasta svar; den är en separat uppgift.

**Klart när:** hela vägen från tom app till en plan fungerar, och det går att backa mellan stegen utan att tappa svar.

## Steg 9.5 · AI-kategorisering (riktig, inte fejkad)

Hittills har Plan-kön (skärm 1) och väntan/sorterings-skärmen (skärm 4) byggts med fast exempeldata. Det här steget kopplar in den faktiska modellen så dumptexten faktiskt blir tolkad, inte bara animerad.

Bygg en server-side API-route (t.ex. app/api/parse-dump/route.ts) som tar emot fritexten från skärm 3, skickar den till Claude API (Haiku-modellen räcker gott för den här klassificeringsuppgiften — billigt och tillräckligt), och får tillbaka ett strukturerat JSON-svar: en lista av föreslagna uppgifter, var och en med rum, prioritet och en kort motivering ("Därför:"-texten på förslagskortet).

API-nyckeln ligger i .env.local, aldrig i klientkod. Väntan/sorterings-skärmens aria-live-steg ska spegla riktiga skeenden i anropet (t.ex. "Läser igenom...", "Föreslår rum...", "Sätter prioritet...") snarare än en tidsstyrd animation.

Ersätt fejkdatan i Plan-kön med de riktiga förslagen — de ska fortfarande visas i streckad ram tills de bekräftas i klump, precis som innan.

Klart när: en riktig fritextdump (t.ex. "kranen droppar, måla om staket, byta filter i ventilationen") går igenom hela kedjan — skickas till modellen, kommer tillbaka som strukturerade förslag, och landar i kön med rätt rum/prioritet/motivering, utan fejkdata kvar någonstans i flödet.

Stoppunkt. Testa prompten mot minst 5–6 olika dumptexter innan du går vidare — inklusive korta (en sak), långa (åtta saker på en rad), och tvetydiga ("fixa lampan" utan rumsangivelse). Om modellen konsekvent gissar fel på något mönster, justera prompten här — inte i efterhand när UI:t redan är byggt runt fel antagande.

## Steg 10 · Tillgänglighetspasset

Fokusfångst i modaler, fokus till rubrik vid skärmbyte, `aria-label` på ikonknappar, genomgång med tangentbord och skärmläsare, test mot 200 % textstorlek.

**Klart när:** hela appen går att använda utan att peka på skärmen.

---

## Medvetet utanför den här planen

- **Profil och konto** — inloggning, lösenord, notisinställningar, radera konto. Ritas när autentiseringen är vald.
- **Historik-fliken** i rumsdetaljen
- **Tom Tidslinje**
- **PDF-exportens faktiska innehåll**
- **Kalender, utöver en enkel agendavy** — egna kalenderhändelser, extern kalendersynk (Google Calendar m.fl.), recurring-rule-editor. Den här rundan visar Kalender bara en datumgrupperad vy av befintlig uppgiftsdata (due dates från prioriterade åtgärder + återkommande sysslor) — ingen ny datamodell, inga egna events.
- **Databasen** — schema, migrationer, Neon-uppsättning
- **AI-kategoriseringen** — anropet som tolkar fritextdumpen till strukturerade förslag. Stubba med fasta svar.
- **Moodboard-generering** (DALL-E)

De tre sista är separata backend- och integrationsuppgifter, inte del av det här UI-handoffet. Fråga innan du bygger något härifrån.
