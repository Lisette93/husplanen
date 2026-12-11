# Husplanen — byggregler

Kopiera in i din repo (t.ex. `docs/design-system.md`) eller i CLAUDE.md/README så koden följer besluten från granskningen.

## 1 · Ytroller

Fem roller. Varje element hör till exakt en.

| Roll | Vad det är | Bakgrund | Ram | Radius |
|---|---|---|---|---|
| **Rum** | skärmens botten | `#F5EFE4` | — | — |
| **Papper** | kort som appen skriver | `#FDFAF6` | `1px #DDD2C2` | `18px` |
| **Fack** | rad i en lista | `#FDFAF6` | `1px #EDE4D3` | `10px` |
| **Röst** | appens ton, förslag, väntan | `#2C2416` | — | `18px` |
| **Beslut** | knapp, val, bekräftelse | `#3A5A40` fylld / transparent | `1.5px #C4A98A` sekundär | `14px` |

**Tre radius för ytor, en för kontroller:** `10px` fack · `14px` beslut och fält · `18px` papper och dialoger. `6px` är **kontrollradien** — kryssrutor och bockar, aldrig något annat. `999px` bara på pill/badge och avatarer. Inget annat värde finns.

## 2 · Fem regler

1. **Kort eller rad beror på vem som talar.** Appen som föreslår något → Papper. Något du bara ska hitta i en lista → Fack.
2. **Ram visar tillstånd.** Heldragen = bekräftat. Streckad = föreslaget, inte bekräftat än. Grön ram = aktivt/ditt.
3. **Fyllning visar avsändare.** Mörk yta = appen talar. Ljus yta = husets innehåll.
4. **Två typroller.** Fraunces 400 för rubrik och tal. DM Sans för allt annat. Inga fler vikter.
5. **Ingen över- eller understorlek.** Brödtext 14px, sekundärtext 13px, etikett 10–11px uppercase med 1.5–2px letter-spacing. Rubrik 24–26px.

## 3 · Färger

```
Bakgrund        #F5EFE4   Rum
Papper          #FDFAF6
Ram ljus        #EDE4D3   fack
Ram             #DDD2C2   papper
Mörk            #2C2416   Röst
Text            #4A3F35   bröd
Text svag       #7A5E4C   sekundär
Accent terra    #A34E26   etiketter, länkar
Grön            #3A5A40   Beslut, aktivt
Fara            #7A1F16   destruktivt — skild från terra
Varning         #8A6410   avvikelse, försening
```

**Aldrig färg som enda bärare.** Prioritet och kalenderstatus visar **form plus ord**: streckad ram + "Väntar på dig", ifylld prick + "Brådskar". En färgblind användare läser samma sak.

## 4 · Ikoner — "Vinjett"

Berättande, inte symboliska. Ett hus har hjärta, planen har en lös penna, tidslinjen har prickad tråd med lappar, kalendern har spiralbindning.

- `viewBox="0 0 32 32"`, en linjevikt: `stroke-width="1.5"`
- `stroke="currentColor"`, `fill="none"`, `stroke-linecap/linejoin="round"`
- `aria-hidden="true"` — etiketten intill bär betydelsen
- 32-ruta för optisk enhet; renderas 22px i nav, 32px i lista
- **Aktivt läge byter bara färg.** Ingen tjockare linje, ingen fylld variant att underhålla.

## 5 · Tillgänglighet — beslutat

- **Kontrast:** all text ≥ 4.5:1 mot sin yta. Full opacitet på ink — ingen `opacity` eller `color-mix` på text.
- **Semantik:** allt klickbart är `<button>` eller `<a>`, aldrig `div` med onClick. Kryssrutor är verkliga `<input type="checkbox">` i `<fieldset>` med `<legend>`. Varje fält har `<label>`.
- **Fokus:** `outline: 3px solid #A34E26; outline-offset: 2px`. Aldrig `outline: none`.
- **Träffyta:** `min-height: 44px` på allt interaktivt, även textlänkar i rader.
- **Skalning:** allt i `rem`, ingen fast `height` på textbärande boxar — bara `min-height`. Testat mot 200 % textstorlek: layouten växer, inget klipps.

### Kvar att lösa i kod (kan inte designas bort)

Tangentbordsordning och skärmläsarupplevelse kräver implementation:
`aria-live` på väntan/sorterings-skärmen, fokusfångst i modaler, `aria-current="page"` i nav, meningsfulla `aria-label` på ikonknappar utan text, och att fokus flyttas till rubriken vid skärmbyte.

## 6 · Fast exempeldata

Alla skärmar visar samma hushåll. Seeda med detta.

**Huset:** Björkstigen 14, Uppsala · villa från 1974 · 132 m²
**Personer:** Sara (avatar S, grön `#3A5A40`) · Karl (avatar K, terra `#A34E26`) — samma rättigheter, ingen planerare
**Rum, inne:** Hall, Vardagsrum, Kök, Badrum, Sovrum, Tvättstuga
**Huskroppen:** Tak, Fasad, Dränering, Trädgård

**Öppna åtgärder:** Kök 2 · Badrum 1 · Tvättstuga 1 · Tak 1 · Trädgård 2
**Tidslinje 2026:** Dränering västra sidan 28 400 kr (12 maj, Uppsala Mark & Grund, garanti till 2036, kvitto + 2 foton, Karl) · Vattenmätaren byttes av kommunen (4 april, ingen kostnad, noterat av Sara) · Ny diskmaskin 3 400 kr (18 mars, Elgiganten). Summa i år: 31 800 kr, 3 garantier löper.
**Badrummets fakta:** renoverat våren 2018 av Uppsala Kakel & Bad · blandare Grohe Eurosmart, garanti till 2027 · golvvärme el · golvbrunn kontrollerad 2019 · ventilation okänd.

- **Rum:** namn, typ (kök/badrum/sovrum/vardagsrum/hall/utomhus/garage/annat), våning (entréplan/övervåning/källare/utomhus). Ett rum måste kunna räkna sina kopplade åtgärder och tidslinjeposter — borttagning blockeras tills de flyttats, och historiken följer med vid flytt.

Två posttyper i Tidslinjen: **åtgärd** (kostnad, leverantör, garantidatum, kvitto, foton, utförare) och **händelse** (bara datum, rubrik, noterad av). Modellen måste bära dem båda från dag ett. Månadsprecision räcker som datum.

## 7 · Utanför scope

Implementationen sker i det befintliga **Next.js**-projektet (PWA) med Neon/Postgres och Vercel. Ramverket är inte en öppen fråga.

De här delarna är separata backend- och integrationsuppgifter och ingår **inte** i UI-arbetet:

- **Databasen** — schema, migrationer, Neon-uppsättning. Datamodellen beskriver vad UI:t behöver, inte hur tabellerna ska se ut.
- **AI-kategoriseringen** — anropet som tolkar fritextdumpen till strukturerade förslag. Stubba med fasta svar.
- **Moodboard-generering** (DALL-E) — finns inte i någon skärm.

## 8 · Skärmstorlek — beslutat

Ingen desktop-omdesign. Husplanen är en PWA byggd för mobil användning; research och personas (Simon, Karin) är genomgående mobila scenarier. Ingen responsiv layout med kolumner, sidopaneler eller breddad navigering ska byggas för större skärmar.

På bredare vyer (desktop, surfplatta i liggande läge): centrera den mobila 320–390px-vyn horisontellt, med `background: #EDE4D3` (eller motsvarande neutral yta) runt om. Ingen innehållslogik ändras — samma komponenter, samma flöden, bara centrerade i en fast bredd.

## 9 · UX-beslut som påverkar bygget

- **Bekräftelsebördan bort.** Frågorna om hus och vanor ställs i onboarding, en gång. Planen godkänns i en klump, inte post för post.
- **Behörigheter finns inte.** Bara ansvar (vem gör vad) och notiser (vem vill veta). Ingen rollmodell, inga rättighetsnivåer.
- **Tidslinjen har synligt värde:** totalsumma spenderat, garantier som löper, PDF-export. Annars är den bara en logg ingen öppnar.
- **Kön bor i Plan**, inte i en egen flik. Streckad ram = inte bekräftat.
