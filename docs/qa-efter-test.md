# QA efter användartesterna

Fram till användartesterna åtgärdas bara fynd av grad 3–4. Fynd av grad 0–2 skrivs upp här och åtgärdas efter testerna.

Graderna är samma som i [qa-rapport-1.md](qa-rapport-1.md): 4–3 = hög, 2 = medel, 1–0 = låg. Typerna är T (tillgänglighet), Q (kvalitet) och B (bygg).

## Fynd

| ID | Skärm | Typ | Problem | Grad | Förslag på åtgärd |
| --- | --- | --- | --- | --- | --- |
| QA-R3-06 | Bygg | B | Lint ger 7 varningar i `tests/qa/*.mjs`: oanvända variabler och uttryck i cdp.mjs, cdp-prod.mjs, flows3.mjs, helpers.mjs och prod.mjs. Appkoden har inga varningar. | 0 | Städa skripten, eller lägg `tests/qa/**` i lintens ignore-lista. |
| QA-R3c-01 | Plan | Q | Serverns HTML visar flikarna innan JS laddats, men ett tryck på dem före hydreringen gör ingenting. Med CPU strypt 6× stod fliken kvar på Åtgärder. Det är vanligt SSR-beteende och ingen regression, eftersom det tidigare inte fanns några flikar alls under den tiden. `app/(main)/plan/page.tsx` | 0 | Kontrollera på en riktigt långsam telefon. Gör flikarna vid behov till länkar (`/plan?flik=rum`) som fungerar även utan JS. |
| QA-R3c-02 | Plan | Q | `useEffect(() => avslutaBorttagning(), [avslutaBorttagning])` körs varje gång context-värdet ändras medan Plan visas, eftersom funktionen skapas om i `useMemo`. Det skadar inget, men effekten körs oftare än kommentaren antyder. `app/(main)/plan/page.tsx:32`, `lib/RumDataContext.tsx:164` | 0 | Lägg funktionen i en `useCallback` utanför `useMemo`, eller anropa den bara när ett rum är på väg bort. |
| QA-R4-01 | Hem (/) vid första besöket | Q | Innan omdirigeringen till onboardingen visas en tom skärm med bottennavigeringen, där Hem är markerad som aktuell sida. Det varar cirka 50 ms, och cirka 400 ms med CPU strypt 6×. Därefter kommer några tomma bildrutor på mellansteget /onboarding. Hems innehåll syns aldrig. `components/nav/ConditionalBottomNav.tsx:6–15`, `app/(main)/page.tsx:43` | 1 | Dölj bottennavigeringen på / tills det är känt att onboardingen är klar (`useSyncExternalStore` med `arOnboardingKlar`). Skicka direkt till `/onboarding/hus`. |
| QA-R4-02 | Onboarding till Hem | Q | Om `localStorage.setItem` kastar men `getItem` fungerar (full kvot, äldre privat läge i Safari) sparas aldrig flaggan, och Hem skickar tillbaka till onboardingen varje gång. Kommentaren i `lib/onboarding.ts:18–24` stämmer inte för det fallet. | 1 | Spara flaggan också i en variabel i modulen, som `arOnboardingKlar` läser först. |
| QA-R4-03 | /onboarding/hus via / | T | Vid första besöket via / flyttar `FokusVidSkarmbyte` fokus till h1, eftersom omdirigeringen räknas som ett skärmbyte. Ingen fokusram syns i Chrome. `components/a11y/FokusVidSkarmbyte.tsx:25–27` | 0 | Kontrollera i Safari/iOS och med VoiceOver. Syns en ram, hoppa över fokusflytten när föregående sökväg var / och användaren inte har gjort något. |
| QA-R4-04 | / före omdirigering, /aterstall | T | Övergångslägena är en tom `<main>` utan h1, och axe ger `page-has-heading-one` (moderate). Hems innehåll finns inte längre i serverns HTML, utan kommer först efter hydreringen. | 0 | Ingen åtgärd krävs. Ge eventuellt /aterstall en visuellt dold h1 och `aria-busy`. |
| QA-R5-01 | Alla (två flikar) | Q | `lib/hemStore.ts` håller datan i en modulvariabel och lyssnar inte på `storage`-händelser. `uppdatera` skriver hela objektet. En flik som glömts öppen med förra testpersonens hushåll skriver tillbaka det hushållet vid nästa ändring, även efter /aterstall i en annan flik. | 2 | Lägg till en `storage`-lyssnare i `prenumerera` som nollställer cachen och meddelar React, eller läs om lagringen i `uppdatera`. Till dess: stäng alla flikar före /aterstall. |
| QA-R5-02 | Tilldela, uppgiftsdetalj, Plan | Q | Tilldelade namn visas i den ordning man klickar ("Anton, Lisa och Maja") och inte i hushållets ordning. `components/plan/TilldelaDialog.tsx:111`, `UppgiftsdetaljView.tsx:37`, `AtgarderFlik.tsx:123` | 1 | Sortera efter `getPersoner()`-ordningen när namnen sparas eller räknas upp. |
| QA-R5-03 | Onboarding steg 3 | T | Efter "+ Lägg till en till" står fokus kvar på knappen, och det nya fältet varken meddelas eller får fokus. `app/(main)/onboarding/dela/page.tsx:114–120` | 1 | Flytta fokus till det nya fältet. |
| QA-R5-04 | Onboarding vid blockerad läsning | Q | När `getItem` kastar räknas onboardingen som klar. Dumpen hamnar då i läget för att lägga till, så namn och rum från steg 2–3 sparas inte, och åtgärderna får rum som inte finns. Det händer bara om man själv skriver /onboarding. | 1 | Avgör läget med en queryparameter från Plan eller en minnesflagga, inte med lagringsflaggan. |
| QA-R5-05 | Hem utan onboarding | Q | Utan hushåll heter personen "Du", och rubriken blir "Inget ligger på dig just nu, Du." `app/(main)/page.tsx`, `lib/hemStore.ts` | 1 | Utelämna ", {namn}" när personen saknar ett riktigt namn. |
| QA-R5-06 | Plan | B | Kommentaren i `app/(main)/plan/page.tsx:14–23` säger att rätt flik finns i serverns HTML. RumDataProvider renderar nu en tom main på servern, så kommentaren stämmer inte och QA-R3c-01 är inte längre relevant. | 0 | Uppdatera kommentaren. |
| QA-R5-07 | Dumpen | Q | Uppskattningen delar på " och " även inom en enda sak: "rensa hängrännor och stuprör" räknas som 2 saker. `lib/parseDump.ts` | 0 | Dela bara på " och " när raden också innehåller komma. |
| QA-R5-08 | Onboarding steg 3 | T | Enter i namnfälten gör ingenting, eftersom det inte finns något `<form>`. Hjälptexten "Skriv ditt namn" är inte kopplad till Nästa med `aria-describedby`. | 0 | Lägg stegets innehåll i ett `<form onSubmit>` och koppla hjälptexten till knappen. |
| QA-R5-09 | Sparad data | Q | Den sparade datan valideras inte. Om `personer: []` kraschar Hem. Det går bara att framkalla genom att ändra lagringen för hand. `lib/hemStore.ts`, `lib/data.ts` | 0 | Fall tillbaka på `TOM` om `personer` är tom eller om `aktuellPersonId` saknas. |
| QA-R5-10 | Rumsdetalj | Q | Ett borttaget rum visar "Rummet är borttaget." under sessionen men "Rummet hittades inte." efter omladdning, eftersom `borttagnaRumIds` bara finns i minnet. | 0 | Ingen åtgärd krävs. |
| QA-R5-11 | lib/data.ts | B | `getRum`, `getAtgarder`, `getTidslinjeposter` med flera läser fortfarande fixturen. Ingen sida använder dem, men de kan få fixturdata att läcka om någon använder dem senare. | 0 | Ta bort dem, eller markera dem som demo-only. |
| QA-R4-05 | /aterstall i installerad PWA | Q | En installerad app har inget adressfält, så /aterstall går inte att skriva in. På iOS har en app på hemskärmen dessutom egen lagring, skild från Safari. | 0 | Kör användartesterna i en webbläsarflik, eller avinstallera och installera om mellan testpersonerna. |

## Inte testat

Det här har inte kunnat testas utanför riktiga enheter. Kör det i samband med användartesterna:

- Svepgesterna för bakåt och framåt i iOS, både i Safari och i installerad PWA, särskilt efter Ta bort rum.
- VoiceOver och TalkBack. Skärmläsarnamnen är bara kontrollerade i Chromes tillgänglighetsträd.
- Installation som PWA på iOS och Android: hemskärmsikon, maskable-beskärning och theme-color i webbläsarens ram.
- Serverns gräns på 40 s mot en riktigt långsam modell.
