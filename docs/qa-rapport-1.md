## QA-rapport: Husplanen (teknisk granskning 2026-10-22)

Inga projektfiler ändrades. `git status` ser likadan ut som när jag började. Alla testskript ligger i scratchpad.

Det allvarligaste felet: åtgärder som skapas via dump/AI-sorteringen ger 404 när man öppnar dem, så de går varken att markera klara eller tilldela.

### Vad jag körde och vad som är statiskt

**Körde och verifierade:**
- `npm run lint` och `npm run build`.
- `npm run dev` gick inte att starta eftersom Lisettes server redan körde på localhost:3000. Jag testade mot den i stället, och den lämnades orörd.
- HTTP-status för alla routes kollades med curl.
- Playwright finns inte i projektet och jag installerade inget. I stället styrde jag den Chrome som redan finns via Chrome DevTools Protocol, med axe-core 4.13 som redan ligger i `node_modules`.
- 28 skärmlägen, inklusive dialoger och flikar, mättes i 320 och 375 px: horisontell scroll, element som går utanför kanten och tryckytor.
- axe kördes på alla 28 lägen i 375 px.
- Alla knappar och länkar på 20 skärmlägen klickades en och en, och jag jämförde DOM och URL före och efter.
- Flöden: dump → sortering, nytt rum, ny post, markera allt klart (tomma lägen), Tillbaka vid direktinträde.
- AI-anropet mockades i webbläsaren: lyckat svar, 500 med JSON, 500 med HTML och 12 s fördröjning. Den riktiga API-nyckeln användes inte.
- Hydreringsfelet kontrollerades också mot produktionsbygget med `next start` (tillfälligt på port 3124, nu stoppat).

**Statisk bedömning:** de rader som är märkta *(statisk)* i tabellen.

### Fyndtabell (sorterad efter grad; 4–3 = hög, 2 = medel, 1–0 = låg)

| ID | Skärm | Typ | Problem | Grad | Förslag på åtgärd |
| --- | --- | --- | --- | --- | --- |
| QA-01 | Uppgiftsdetalj | Q | Åtgärder från dump-flödet ger 404. Serversidan slår upp id:t i fixturen (`app/(main)/plan/[atgardId]/page.tsx:7-9` → `lib/data.ts:52`), men de nya id:na (`atgard-dump-…`) finns bara i klientens state. Verifierat: klick på en ny bekräftad åtgärd gav "404 This page could not be found". | 4 | Ta bort `getAtgardById`/`notFound()` i page.tsx och skicka bara `atgardId` vidare. `UppgiftsdetaljView.tsx:21` har redan ett läge för "finns inte". |
| QA-02 | Tidslinje | Q | FAB:en "+" (lägg till manuellt) svävar inte. `position:fixed` hamnar inuti `[transform:translateZ(0)]` (`app/(main)/layout.tsx:11`, `tidslinje/page.tsx:148`). Verifierat i 375×667: FAB:ens top = 1221 px, så den syns bara när man scrollat till botten. | 3 | Lägg FAB:en i en `sticky`-wrapper ovanför nav, eller ta bort transformen och centrera med vanlig `fixed` + `left-1/2`/max-width. |
| QA-03 | Tidslinje | Q | "Lagt på huset i år" och "garantier löper" uppdateras aldrig. De räknas på fixturen (`tidslinje/page.tsx:79-80`, `lib/data.ts:90-103`), inte på context. Verifierat: summan stod kvar på 31 800 kr efter en ny post på 5 000 kr. Årtalet är också hårdkodat (`REFERENSAR = 2026`, rad 18). | 3 | Räkna på `tidslinjeposter` från `useRumData()`, och ta året från `new Date()`. |
| QA-04 | Ny tidslinjepost | T | Fälten saknar kopplad label: `<label>` utan `htmlFor`/`id` för Vad hände?, När, Rum, Kostnad och Garanti till (`tidslinje/ny/page.tsx:139-147, 151-158, 162-175, 184-196, 201-213`). axe: `label` critical ×2 och `select-name` critical. | 3 | Lägg till `htmlFor` + `id` (`useId`), eller använd `TextField`. |
| QA-05 | Tidslinje-dialogen (Markera klar) | T | Samma fel i `components/tidslinje/TidslinjeDialog.tsx:74-99`. axe flaggar det inte, eftersom placeholdern blir namnet: kostnadsfältet heter alltså "0". | 3 | `htmlFor`/`id` på båda fälten. |
| QA-06 | Redigera rum | T | Flytta-selecten saknar namn (`plan/rum/[rumId]/redigera/page.tsx:100, 125`). axe: `select-name` critical. | 3 | `aria-label="Flytta till rum"` eller en synlig label. |
| QA-07 | Plan / Åtgärder | Q | Knappen "Ändra" på förslagskortet har ingen handler (`app/(main)/plan/AtgarderFlik.tsx:54`). Verifierat: inget händer. Rum och prioritet går inte att rätta före bekräftelse. | 3 | Koppla till redigering, eller dölj knappen tills den finns. |
| QA-08 | Onboarding steg 3 (Vi är flera) | Q | "Dela länk" har ingen handler (`onboarding/dela/page.tsx:96`). Verifierat. Det finns inget annat sätt att bjuda in. | 3 | `navigator.share`/kopiera länk, eller dölj knappen. |
| QA-09 | Hem / Tidslinje | Q | Avataren (som enligt specen ska leda till Hushåll) är en `<span>` som inte går att klicka (`app/(main)/page.tsx:58`, `tidslinje/page.tsx:94`, `components/ui/Avatar.tsx:13`). Det finns ingen Hushåll-route (`/hushall` ger 404). | 2 | Kontrollera om Hushåll är planerat. Gör i så fall avataren till en `Link` med `aria-label="Hushåll"`. |
| QA-10 | Uppgiftsdetalj | Q | Döda knappar: "Föreslå en ändring" (`UppgiftsdetaljView.tsx:117`) och "Boka en tid" (`:152`). Verifierat. | 2 | Koppla eller dölj. |
| QA-11 | Rumsdetalj / Fakta | Q | "Lägg till som åtgärd" i Röst-rutan har ingen handler (`plan/rum/[rumId]/page.tsx:209`). Verifierat. | 2 | Koppla till `laggTillForeslagnaAtgarder`, eller dölj. |
| QA-12 | Plan, tomt läge | Q | "Se vad som är vanligt i din villa" saknar onClick (`AtgarderFlik.tsx:153`) *(statisk; tomt läge nått, knappen inte klickad)*. | 2 | Koppla eller dölj. |
| QA-13 | Hem / Tidslinje | Q | Rumsnamn hämtas från fixturen med `getRumById` (`page.tsx:37, 107`, `tidslinje/page.tsx:21`). Verifierat: en post i ett nytt rum visas som "oktober · " utan rum. Omdöpta rum visar gammalt namn *(statisk)*. | 2 | Slå upp rummet i `useRumData().rum`. |
| QA-14 | Onboarding / sortering | Q | Rummen man kryssat i steg 2 skickas inte till AI:n. Anropet använder contextens `rum` (`onboarding/sortering/page.tsx:71`), och rummen skapas först i `slutfor` (rad 41-46). AI:n kan därför inte välja t.ex. Garage eller Gillestuga *(statisk)*. | 2 | Skicka befintliga rum + wizard-rum till `sorteraDumptext`, eller skapa rummen före anropet. |
| QA-15 | Sortering (AI) | Q | Ingen timeout. Klienten saknar AbortController (`lib/parseDump.ts:19`), och SDK:n har 10 min standardtimeout + 2 omförsök (`app/api/parse-dump/route.ts:86`). Verifierat med 12 s fördröjning: spinnern står kvar. Avbryt fungerar, och svar som kommer sent ignoreras. | 2 | `AbortSignal.timeout(~20 s)` i fetch, `timeout`/`maxRetries` på `new Anthropic()`, och ett tydligt felmeddelande. |
| QA-16 | Uppgiftsdetalj, Rumsdetalj, Redigera | Q | "Tillbaka" använder `router.back()` (`UppgiftsdetaljView.tsx:25, 65`; `plan/rum/[rumId]/page.tsx:50, 69`; `redigera/page.tsx:33`). Verifierat: vid direktinträde lämnar man appen (about:blank). Efter "Spara", som gör `router.push`, leder Tillbaka till formuläret igen *(statisk)*. | 2 | Använd fasta föräldra-routes, eller `router.replace` efter spara. |
| QA-17 | Uppgiftsdetalj | Q | Förarbete-kryssrutorna är okontrollerade och ligger inte i state (`UppgiftsdetaljView.tsx:135`). Kryssen försvinner redan när man lämnar sidan, inte bara vid omladdning *(statisk)*. | 2 | Spara kryssen per åtgärd i RumDataContext. |
| QA-18 | Ny tidslinjepost | Q | En händelse sparas alltid som "noterat av Sara" (`tidslinje/ny/page.tsx:52`), fast aktuell användare är Karl (`lib/data.ts:26`). | 2 | `getAktuellPerson().id`. |
| QA-19 | Plan / Åtgärder | T | Den kompakta förslagsraden bekräftar direkt vid tryck (`AtgarderFlik.tsx:72-76`), men knappens tillgängliga namn är bara "K Rensa hängrännan Trädgård · Gör snart" med en ›-pil. Namnet säger inte att trycket bekräftar. | 2 | Ange `aria-label` med "Bekräfta …", eller låt raden öppna kortet. |
| QA-20 | Redigera rum | T | Kontrast: "Ta bort rum" har #C4A98A på #F5EFE4 = 1,95:1 (`redigera/page.tsx:157`; axe serious). | 2 | `text-text-svag` (5,19:1), och `text-fara` som aktivt läge. |
| QA-21 | Rumsdetalj / Fakta | T | Kontrast: etiketten "Husplanen noterar" har terra på mörk = 2,68:1 (`plan/rum/[rumId]/page.tsx:202`; axe serious). Kantlinjen på knappen bredvid (#7A6A57) har 2,94:1 (rad 209). | 2 | `text-streckad` (6,85:1) på mörk yta. |
| QA-22 | Tidslinje-dialogen, Ny post | T | Placeholdertext i `text-streckad` = 2,15:1 ("Firma eller ni själva", "0") (`TidslinjeDialog.tsx:85, 98`; `tidslinje/ny/page.tsx:195`). | 2 | `placeholder:text-text-svag` (5,7:1). |
| QA-23 | Alla formulär | T | Kanter på kontroller ligger under 3:1 (WCAG 1.4.11). Omarkerad kryssruta/radio i `border-streckad` = 2,15:1 mot papper (`Checkbox.tsx:28`, `RadioRow.tsx:29`, onboarding-sidorna). Omarkerade pills i `ram-stark` = 1,48:1 (`onboarding/hus/page.tsx:80`, `RumFormular.tsx:58`). Textfält i `border-ram` = 1,30:1 (`TextField.tsx:26`). | 2 | Mörkare kanttoken (≥ 3:1), t.ex. `text-svag` som kant. |
| QA-24 | Sortering, felläge | T | Knappen "Försök igen" (grön) ligger på grön bakgrund (`onboarding/sortering/page.tsx:111, 119`). Knappens kant har 1:1 mot bakgrunden. | 2 | Ljus knapp (bakgrund `bakgrund`, text `gron`) på den gröna ytan. |
| QA-25 | Rumsdetalj / Fakta | T | Att en uppgift är "för gammal" visas bara med färg (`text-varning`, `plan/rum/[rumId]/page.tsx:22`). Prioritet visas däremot alltid i text (kontrollerat i AtgarderFlik, RumFlik, Hem, Uppgiftsdetalj). | 2 | Lägg till text/ikon, t.ex. "· äldre än 5 år". |
| QA-26 | Redigera rum, Ny post, Tidslinje-dialogen | T | Tryckytor under 44 px (mätt i 320 px). Flytta 32×19 (`redigera/page.tsx:93`). Kostnadsfältet 96×20 resp. 207×23: omslagsdiven är ingen label, så bara själva inputen tar emot tryck (`tidslinje/ny/page.tsx:188`, `TidslinjeDialog.tsx:78`). "Föreslå en ändring" 113×20 (inline). | 2 | `min-h-[44px]` på Flytta. Gör omslaget till `<label>` eller ge inputen `h-full`. |
| QA-27 | PWA | B | Ingen manifest-fil och ingen service worker (`/manifest.webmanifest` och `/manifest.json` ger 404). `public/` innehåller bara Next-standard-SVG:er, och `app/layout.tsx:18` saknar manifest och ikoner. Appen går inte att installera som PWA. | 2 | `app/manifest.ts` + ikoner (se Next-dokumentationen i `node_modules/next/dist/docs/`). |
| QA-28 | Plan, Rumsdetalj, Ny post m.fl. | T | Tryckytor smalare än 44 px (höjd 44): fliken "Rum" 33 (`plan/page.tsx:49`), "Fakta" 37, "Ändra" 36 (`plan/rum/[rumId]/page.tsx:77, 110`), "Avbryt" 38 och "Spara" 36 (`rum/ny/page.tsx:28, 32`; `redigera/page.tsx:59, 63`; `tidslinje/ny/page.tsx:75, 82`). Dump-chipsen är 40 px höga (`onboarding/dump/page.tsx:74`). | 1 | `min-w-[44px]` / `px-2`. |
| QA-29 | Plan, Rumsdetalj | T | Flikarna har `role="tab"` men saknar piltangentsnavigering och roving tabindex (`plan/page.tsx:29-61`, `plan/rum/[rumId]/page.tsx:85-122`). | 1 | `tabIndex={aktiv ? 0 : -1}` + piltangenter. |
| QA-30 | Plan, "hittades inte"-lägen | T | Ingen h1 (axe `page-has-heading-one`): rubriken på Plan är en span (`plan/page.tsx:17`), och fliken har bara h2. Dialogrubriken är h3 (`components/ui/Dialog.tsx:84`; axe `heading-order`). | 1 | h1 på Plan, h2 i Dialog. |
| QA-31 | Plan / Åtgärder | Q | Avsändarraden har hårdkodat "· igår" (`AtgarderFlik.tsx:17`). Verifierat: ett förslag som skapades nyss visar "Karl la till · igår". | 1 | Räkna från `skapadDatum`. |
| QA-32 | Ny tidslinjepost (dev) | B | Hydreringsfel i konsolen bara i dev: `FokusVidSkarmbyte.tsx:17-28` sätter `tabindex="-1"` på h1 innan Suspense-innehållet hydrerats (StrictMode kör effekten två gånger). Produktionsbygget var verifierat fritt från fel. | 1 | Hoppa över fokus tills efter hydrering, eller sätt `tabIndex={-1}` direkt i JSX. |
| QA-33 | Bygg | B | `npm run lint` avslutas med fel: 2 errors (`react/no-deprecated` på rad 198, `no-assign-module-variable` på rad 1215) och 8 warnings, alla i `design/support.js`. Själva appkoden är fri från lintfel. | 1 | Lägg `"design/**"` i `globalIgnores` i `eslint.config.mjs`. |
| QA-34 | Bygg | B | Bygget lyckas: 17 routes, TypeScript utan fel. En varning: "Next.js ignored package-lock.json in C:\Users\Liset" (en lockfil utanför repot). | 1 | Ta bort den lösa `C:\Users\Liset\package-lock.json`, eller sätt `turbopack.root`. |
| QA-35 | Sortering | Q | Vid omladdning eller direktinträde på `/onboarding/sortering` är dumptexten borta. Verifierat: "Ingen text att sortera.", och "Försök igen" misslyckas likadant varje gång. | 1 | Dölj "Försök igen" när texten är tom, eller skicka tillbaka till dump. |
| QA-36 | Hem, Uppgiftsdetalj | Q | Element som ser klickbara ut men inte är det (span): "Prata in istället" (`onboarding/dump/page.tsx:62`), "{rum} →" (`UppgiftsdetaljView.tsx:70`), "Fyll i" (`plan/rum/[rumId]/page.tsx:32`). | 1 | Gör dem till länkar/knappar, eller ändra stilen. |
| QA-37 | Tidslinje | Q | Knappen "Spara som PDF till mäklaren" gör ingenting (`tidslinje/page.tsx:113`). Verifierat. PDF-export är medvetet inte byggd. | 1 | Dölj, eller visa "kommer snart". |
| QA-38 | Sortering | T | Spinnern snurrar även när systemet ber om reducerad rörelse (`onboarding/sortering/page.tsx:136`). | 1 | `motion-safe:animate-spin`. |
| QA-39 | Hem, Tidslinje | T | Avatarer läses upp som en lös bokstav ("K") utan sammanhang (`page.tsx:58`, `tidslinje/page.tsx:94`). | 1 | `aria-label`/`title` med namn, eller `aria-hidden` när namnet redan står bredvid. |
| QA-40 | Rum-fliken, Tidslinje, Ny post | Q | Tomma lägen saknas *(statisk)*: Rum-fliken visar rubrikerna "Inne"/"Huskroppen" utan rader om alla rum tas bort (`RumFlik.tsx:98-124`). Tidslinjen har inget tomt läge (`tidslinje/page.tsx:118`). Ny post sparar `rumId: ""` om det inte finns några rum (`tidslinje/ny/page.tsx:33`). | 1 | Lägg till tomlägestexter, och kräv ett rum. |
| QA-41 | Tidslinje | Q | Tidslinjen har ingen sökfunktion i koden. Det är ett faktakonstaterande, eftersom CLAUDE.md kräver sökbarhet. | 0 | – |
| QA-42 | Kalender | Q | Kalender-fliken är en platshållare: "Kommer i ett senare steg." (`kalender/page.tsx:5`). | 0 | – |
| QA-43 | Onboarding | Q | Onboarding nås bara via URL (`/onboarding`). Svaren för byggår, exakt år, klimatzon och delning används ingenstans utanför onboardingens provider. `/plan/rum/finnsinte` ger HTTP 200 (soft 404), medan `/plan/finnsinte` ger 404. | 0 | – |

### Samma fynd grupperade per kategori

- **Bygg/lint:** QA-27, 32, 33, 34.
- **Brutna länkar:** QA-01 (ny åtgärd ger 404) och QA-16 (Tillbaka lämnar appen). Alla övriga interna `href`/`router.push` pekar på routes som finns; curl gav 200 eller 307.
- **Döda knappar:** QA-07, 08, 10, 11, 12, 36, 37 (QA-09 gäller avataren).
- **Responsivt:** ingen horisontell scroll och inga element utanför högerkanten i något av de 28 lägena, varken i 320 eller 375 px. Fynden är QA-02 (FAB), 26 och 28 (tryckytor).
- **Tomma lägen och fel:** Hem och Plan tomma, flikarna i Rumsdetalj, samt "finns inte"-lägena är verifierade och fungerar. AI-felen 500 med JSON och 500 med HTML visar begripliga meddelanden. Fynden är QA-15, 35, 40.
- **Tillgänglighet:** QA-04, 05, 06, 19–26, 28–30, 38, 39.
- **Data i state:** QA-03, 13, 14, 17, 18, 31.

### Vad som försvinner vid omladdning

Vid omladdning tappas allt i RumDataProvider: rum, åtgärder (bekräftelser, klarmarkeringar och tilldelningar) och tidslinjeposter. Allt i OnboardingProvider tappas också: alla onboarding-svar och dumptexten. Förarbete-kryssen tappas redan när man navigerar bort från sidan (QA-17).

### Det här kunde jag inte testa – Lisette behöver göra det själv

- Riktiga telefoner: iOS Safari och Android Chrome, särskilt `type="month"`/`number` och tangentbord som täcker fält i dialoger.
- VoiceOver och TalkBack (jag gjorde bara automatiska axe-kontroller och kodläsning).
- Hela flöden med bara tangentbord (fokusfångsten i Dialog är bara läst i koden).
- Installerad PWA. Den går inte att installera alls just nu (QA-27).
- Ett riktigt AI-anrop med verkligt svar och verklig svarstid. Allt var mockat för att inte använda API-nyckeln.
- 200 % zoom eller större systemtext, liggande läge, Firefox/Safari på desktop, prestanda.
- `@axe-core/playwright` och Playwright är inte installerade. Lisette kan välja om de ska läggas till för att köra samma tester i CI.

### Filer

Testskripten ligger i `C:\Users\Liset\AppData\Local\Temp\claude\c--Users-Liset-Desktop-F25D-EXAMENSARBETE-Husplanen\c53e3d8d-2660-42d5-9f2a-c6bd7b3836e0\scratchpad\`:
- `C:\Users\Liset\AppData\Local\Temp\claude\c--Users-Liset-Desktop-F25D-EXAMENSARBETE-Husplanen\c53e3d8d-2660-42d5-9f2a-c6bd7b3836e0\scratchpad\audit.mjs` – axe + mått i 320/375 px
- `C:\Users\Liset\AppData\Local\Temp\claude\c--Users-Liset-Desktop-F25D-EXAMENSARBETE-Husplanen\c53e3d8d-2660-42d5-9f2a-c6bd7b3836e0\scratchpad\audit.json` – rådata från axe och mätningarna
- `C:\Users\Liset\AppData\Local\Temp\claude\c--Users-Liset-Desktop-F25D-EXAMENSARBETE-Husplanen\c53e3d8d-2660-42d5-9f2a-c6bd7b3836e0\scratchpad\dead.mjs` – klickar varje knapp/länk
- `C:\Users\Liset\AppData\Local\Temp\claude\c--Users-Liset-Desktop-F25D-EXAMENSARBETE-Husplanen\c53e3d8d-2660-42d5-9f2a-c6bd7b3836e0\scratchpad\flows1.mjs` till `flows4.mjs` – flödestester
- `C:\Users\Liset\AppData\Local\Temp\claude\c--Users-Liset-Desktop-F25D-EXAMENSARBETE-Husplanen\c53e3d8d-2660-42d5-9f2a-c6bd7b3836e0\scratchpad\cdp.mjs` – hjälpmodul för Chrome och mockningen av AI-anropet
