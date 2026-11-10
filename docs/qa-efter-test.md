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
| QA-R4-05 | /aterstall i installerad PWA | Q | En installerad app har inget adressfält, så /aterstall går inte att skriva in. På iOS har en app på hemskärmen dessutom egen lagring, skild från Safari. | 0 | Kör användartesterna i en webbläsarflik, eller avinstallera och installera om mellan testpersonerna. |

## Inte testat

Det här har inte kunnat testas utanför riktiga enheter. Kör det i samband med användartesterna:

- Svepgesterna för bakåt och framåt i iOS, både i Safari och i installerad PWA, särskilt efter Ta bort rum.
- VoiceOver och TalkBack. Skärmläsarnamnen är bara kontrollerade i Chromes tillgänglighetsträd.
- Installation som PWA på iOS och Android: hemskärmsikon, maskable-beskärning och theme-color i webbläsarens ram.
- Serverns gräns på 40 s mot en riktigt långsam modell.
