# QA efter användartesterna

Fram till användartesterna åtgärdas bara fynd av grad 3–4. Fynd av grad 0–2 skrivs upp här och åtgärdas efter testerna.

Graderna är samma som i [qa-rapport-1.md](qa-rapport-1.md): 4–3 = hög, 2 = medel, 1–0 = låg. Typerna är T (tillgänglighet), Q (kvalitet) och B (bygg).

## Fynd

| ID | Skärm | Typ | Problem | Grad | Förslag på åtgärd |
| --- | --- | --- | --- | --- | --- |
| QA-R3-06 | Bygg | B | Lint ger 7 varningar i `tests/qa/*.mjs`: oanvända variabler och uttryck i cdp.mjs, cdp-prod.mjs, flows3.mjs, helpers.mjs och prod.mjs. Appkoden har inga varningar. | 0 | Städa skripten, eller lägg `tests/qa/**` i lintens ignore-lista. |

## Inte testat

Det här har inte kunnat testas utanför riktiga enheter. Kör det i samband med användartesterna:

- Svepgesterna för bakåt och framåt i iOS, både i Safari och i installerad PWA, särskilt efter Ta bort rum.
- VoiceOver och TalkBack. Skärmläsarnamnen är bara kontrollerade i Chromes tillgänglighetsträd.
- Installation som PWA på iOS och Android: hemskärmsikon, maskable-beskärning och theme-color i webbläsarens ram.
- Serverns gräns på 40 s mot en riktigt långsam modell.
