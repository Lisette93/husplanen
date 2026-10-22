# Handoff: Husplanen

## Översikt

Husplanen är en mobilapp för hushåll som äger ett hus. Den tar emot slarvigt formulerade saker man kommer på ("kranen droppar"), sorterar dem till rum och en rimlig ordning, och håller en tidslinje över vad man faktiskt har gjort med huset — med kostnad, garanti och kvitto.

Appens hela idé är att **avlasta**, inte att kommendera. Det styr copy, ton och interaktionsval genomgående: appen föreslår, människan bestämmer.

## Om designfilerna

Filerna i `design/` är **designreferenser skrivna i HTML** — prototyper som visar avsett utseende och beteende. De är **inte produktionskod att kopiera**.

**Ramverket är redan valt och projektet är påbörjat.** Implementationen sker i det befintliga **Next.js**-projektet (PWA), med **Neon/Postgres** som databas och **Vercel** för drift. Återskapa skärmarna där, med projektets etablerade mönster och mappstruktur. Välj inte ramverk, och starta inget nytt projekt.

Skärmarna är ritade som mobilvyer (320px). Det är en PWA — bygg mobilfönstret först och låt layouten hålla på bredare skärmar utan att bli en desktop-app.

HTML-filerna är Design Components och behöver `design/support.js` i samma mapp för att renderas — öppna dem i en webbläsare för att se skärmarna.

## Fidelitet

**Hi-fi.** Färger, typografi, spacing, radius och copy är slutgiltiga och genomarbetade. Återskapa dem exakt. Undantaget är exempeldatan, som är påhittad men avsiktligt konsekvent — se avsnittet Exempeldata.

Rita **inte** om komponenter för att passa ett komponentbibliotek. Grammatiken (se `BYGGREGLER.md`) är designens innehåll, inte dess dekoration.

## Läs först

`BYGGREGLER.md` i den här mappen är den normativa specen: fem ytroller, fem regler, tre radius, funktionella färger, ikonregler, tillgänglighetsbeslut och fast exempeldata. **Följ den framför den här filens sammanfattningar om de någonsin skulle skilja sig.**

## Byggordning

Beställaren vill bygga **steg för steg**, med tid att hänga med och reflektera mellan varje steg. Se `BUILD_PLAN.md`. Respektera det: bygg ett steg, visa resultatet, stanna och vänta. Bygg inte vidare på eget initiativ.

---

# Skärmar

Skärmarna är numrerade som i `design/Husplanen - Nya och förbättrade skärmar.dc.html`. Numren används i all kommunikation — behåll dem.

Alla skärmar är ritade i en 320px-bred telefon, innehållsyta med `padding: 24px 20px 16px`, minsta höjd 664px. Innehållet ligger i en kolumnflex; bottennavigeringen sitter med `margin-top: auto` ovanför en `1px solid #EDE4D3`-linje.

## Bottennavigering (alla huvudskärmar)

Fyra flikar: **Hem · Plan · Tidslinje · Kalender**. Varje flik är 66×48px, kolumn, `gap: 4px`, ikon 22px över etikett 10px. Aktiv flik `#3A5A40` + `font-weight: 500`; inaktiv `#7A5E4C`. **Aktivt läge byter bara färg** — ingen fylld ikonvariant, ingen tjockare linje.

Ikonerna ("Vinjett") finns som inline SVG i designfilerna, `viewBox="0 0 32 32"`, `stroke-width="1.5"`, `currentColor`. Kopiera path-datan därifrån — de är berättande (hus med hjärta, plan med lös penna, tidslinje som prickad tråd med lappar, kalender med spiralbindning) och går inte att ersätta med ett ikonbibliotek utan att tappa appens ton.

## 1 · Plan med bekräftelsekö

Startpunkten för planering. Header "Husplanen" + "+ Lägg till". Två flikar under: **Åtgärder** (aktiv, terra underline `2px #A34E26`) och **Rum**.

Innehåll: eyebrow "Alla rum", rubrik "Alla åtgärder." (Fraunces 24px), sekundär "8 planerade · 3 väntar på dig". Sedan förslagskort i streckad ram (`1.5px dashed #C4A98A`, radius 18px) för det som väntar på bekräftelse, följt av bekräftade åtgärder i heldragna kort.

Förslagskortets fyra fasta delar: avatar + avsändarrad ("Karl la till · igår" eller "Husplanen föreslår"), rubrik i Fraunces 18px, motivering med fetstilt "Därför:", två knappar (primär grön "Lägg i planen" + sekundär "Ändra").

**Kön bor här, inte i en egen flik.** Streckad ram = inte bekräftat än.

## 2 · Uppgiftsdetalj

Pills högst upp (prioritet + insats), rubrik Fraunces 24px, metarad "2–3 timmar · Kan vänta · Kök".

Tilldelningsblock: avatarstapel (30px, andra avataren `margin-left: -10px`), etikett "Ni gör den tillsammans", namn. Tilldelningen visar bara vem som gör uppgiften — ingen ruta om vad man "får" göra, eftersom alla i hushållet kan ändra och markera klar (rollmodellen är borttagen, se BYGGREGLER §9).

Sedan "Varför" (motivering), "Förarbete" (kryssrutelista, 44px rader, `1px solid #EDE4D3` mellan), och primär åtgärdsknapp.

**Begränsningar står i klarspråk, aldrig som gråad knapp.**

## 3 · Onboarding, steg 4 av 4 — dumpen

Eyebrow "Steg 4 av 4", rubrik "Är det något du redan vet?", instruktion "Skriv av dig. En sak per rad, slarvigt går bra — vi sorterar och frågar om resten sen."

Fritextfält, sedan chips-förslag under etiketten "Vanligt i en villa från 1970-talet" (pillar, `1.5px solid #D9CFC4`, min-höjd 40px) som fyller fältet vid tryck.

## 4 · Väntan / sortering

Mörk skärm (`#2C2416`, roll Röst). Spinner 64px (`2px solid #B7D2BC` med `border-top-color: #F5EFE4`), rubrik "Vi sorterar dina 4 saker." i `#F5EFE4`, förklaring i `#B7D2BC`.

Under: tre konkreta steg som betas av, inte en anonym progressbar. "Avbryt" som textknapp underst.

**Behöver `aria-live="polite"` på stegtexten i implementationen.**

## 5 · Tomt läge

Rubrik "Planen är tom. Det är helt okej." Förklaring, primär "Dumpa nu" + sekundär "Se vad andra hus har". Tre tomma platshållarrutor (`1.5px dashed #C4A98A`) som antyder form utan att skälla.

## 6 · Hem, i fas

För veckor när inget brådskar. Datum i terra, eyebrow "Hemma just nu", rubrik "Inget brådskar den här veckan.", en sammanfattningsruta med antal avklarade och länk till Tidslinjen.

## 7 · Hushåll

Lista över medlemmar med avatar 36px, namn, och vad de gör — **inte** behörighetsnivåer. Roller finns inte i modellen; bara ansvar och notiser.

## 8 · Hem, normalläge

Eyebrow "Hemma just nu", rubrik "Du behöver inte göra allt på en gång.", ett prioriterat kort, sedan numrerad lista (Fraunces italic `#A34E26` som radnummer) med resten i rimlig ordning.

## 9–12 · Övriga omarbetade skärmar

Bekräfta-flöde, uppgiftsdetalj utan tilldelning, kalender och Tilldela. Se designfilen; noterna under varje skärm förklarar vad som ändrades och varför.

**12 · Tilldela** är värd särskild uppmärksamhet: kryssrutor är **verkliga** `checkbox` i `fieldset`, "ingen tilldelad" är en textknapp under listan (inte en kryssruta som beter sig som knapp), inbjuden-men-osvarad medlem syns med status i stället för att saknas, och rutan nederst förklarar vad tilldelningen innebär.

## 13 · Rum-fliken

Samma header och flikar som skärm 1, men **Rum** aktiv.

Högst upp husprofilen som Papper-kort: eyebrow "Ert hus", "Björkstigen 14" i Fraunces 20px, "Villa från 1974 · 132 m² · Uppsala", och en avatarrad avdelad med `1px solid #EDE4D3`.

Sedan två grupper — **Inne** och **Huskroppen** — som rader (Fack, radius 10px, `1px solid #EDE4D3`, min-höjd 56px, 4px mellan). Varje rad: rumsnamn 14px/500, sekundärrad, och till höger antingen en antalspill (`#EDE4D3`, 12px) eller ett em-streck.

Sekundärraden bär alltid *senast gjort* eller *vem det väntar på* — aldrig "0 åtgärder". Stillsamma rum får dela en rad ("Sovrum · Hall") i stället för att fylla listan med nollor.

**Rum är rader, inte kort** — rummet talar inte, du letar bara upp det.

## 14 · Rumsdetalj · Fakta

Tillbakapil 44px + rumsnamn i Fraunces 22px. Tre flikar: **Åtgärder (1) · Historik · Fakta** — Fakta aktiv i den här skissen.

Faktalista som rader: etikett 12px `#7A5E4C` över värde 14px/500 `#2C2416`. Kända värden i heldragen ram; **okända värden i streckad ram** med "Fyll i" i terra. Garanti visas som pill med ram plus ord (`1.5px solid #3A5A40`, "Garanti till 2027"), aldrig som färgad prick. Uppgifter som är för gamla får `#8A6410` (varning) — t.ex. "Kontrollerad senast 2019".

Nederst ett mörkt Röst-kort: "Husplanen noterar" + ett argument som bygger på faktan ovanför, med sekundärknapp "Lägg till som åtgärd". Det är enda stället på skärmen där appen argumenterar.

## 15 · Tidslinjen

Header + avatar. Rubrik "Vad ni har gjort med huset."

Sammanfattningskort högst upp: två tal i Fraunces 24px ("31 800 kr / Lagt på huset i år" och "3 / garantier löper") plus sekundärknapp "Spara som PDF till mäklaren". **Värdet ligger först — en logg utan värde öppnar ingen.**

Sedan årsetikett och trådade poster: en vertikal 1px-linje `#D9CFC4` med en prick per post, `gap: 12px` till innehållet.

**Två posttyper, läsbara utan färg:**

| | Åtgärd (ni gjorde det) | Händelse (det hände huset) |
|---|---|---|
| Prick | fylld `#3A5A40`, 10px | tom, `1.5px solid #C4A98A` |
| Behållare | Papper, radius 18px, `1px solid #DDD2C2` | Fack, radius 10px, `1px solid #EDE4D3` |
| Innehåll | datum · rum, rubrik Fraunces 17px, belopp 18px/500 + leverantör, pillar för garanti och kvitto, utförarrad med avatar | datum · rum, rubrik 14px/500, "Ingen kostnad · noterat av …" |

## 16 · Karls vy · tilldelat till dig

Vyn för den som har något tilldelat. Överst ett mörkt notiskort (Röst): egen avatar + "**Rensa hängrännan** är din." (inget namn på vem som tilldelade) + "Före hösten · Trädgård · ingen brådska den här veckan". Den sista delen är avsiktlig — den gör att det inte känns som en order.

Därunder Karls Hem: rubrik "Två saker ligger på dig, Karl.", avlastande underrad, det tilldelade som Papper-kort (överrad: vem som lade till den, t.ex. "Sara la till" eller "Husplanen föreslår") med två knappar — primär "Markera klar" och sekundär **"Inte jag"** (tar bort tilldelningen; åtgärden ligger kvar bekräftad i Plan, och en tilldelning måste kunna lämnas tillbaka utan konflikt).

Nederst en streckad ruta: "Allt du lägger till hamnar i Plan. Där kan ni båda ändra och välja vem som gör vad." Tomt läge: "Inget här än. Lägg till något så hamnar det i Plan."

## 17 · Onboarding steg 1 · Ditt hus

Stegindikator överst: fyra 3px-band med `gap: 4px`, ifyllda `#A34E26`, kommande `#DDD2C2`. Eyebrow "Steg 1 av 4", rubrik "Vad är det för hus?".

Tre frågor, alla förifyllda:

- **Bostadstyp** — Villa / Radhus / Lägenhet som pillar i en rad, `flex: 1` var. Vald är fylld grön.
- **Byggår** — fem spann som wrappande pillar (Före 1950 · 1950–1975 · 1976–1990 · 1991–2005 · Efter 2005), plus textknappen "Jag vet exakt år" under.
- **Klimatzon** — Papper-kort som förklarar gissningen ("Vi gissar zon 3 utifrån Uppsala"), sedan fyra rader med färgband (24×12px) till vänster. Vald rad får `1.5px solid #3A5A40` + `rgba(58,90,64,.08)` och ordet "Vald".

Båda pillgrupperna är radiogrupper i `fieldset` med synlig legend. Zonbandet kan bytas mot en riktig Sverigekarta när en asset finns — **raderna måste finnas kvar oavsett**, så zonen går att välja utan att peka på en karta.

## 18 · Onboarding steg 2 · Vilka rum

Rubrik "Vilka rum har du?", instruktion "Vi har kryssat av det som är vanligt i en villa från 1970-talet. Rätta oss."

Tvåkolumnsgrid (`gap: 8px`) med rumsrutor, min-höjd 56px. **Verkliga kryssrutor i ett `fieldset`**, inte kort som togglar. Kryssat = `1.5px solid #3A5A40` + fylld 22px-ruta med bock (form och färg samtidigt). Okryssat = `1px solid #EDE4D3` + tom ruta med `1.5px solid #C4A98A`.

Förifyllt utifrån steg 1 (bostadstyp + byggår). Under griden en streckad rad "+ Lägg till eget rum" som öppnar samma formulär som skärm 20, med hjälptext om snickarbod/altan/växthus.

Primärknappen räknar med: **"Nästa · 8 rum"** — konsekvensen syns före trycket.

## 19 · Onboarding steg 3 · Bor ni flera här

Två radioalternativ som Papper-kort med 22px rund markör, rubrik och en förklarande rad:

- **Bara jag** — "Ingen tilldelning, inga notiser till någon annan."
- **Vi är flera** — "Ni delar planen. Alla kan lägga till, ändra och bocka av, och ni ser vem som gör vad."

Vid "Vi är flera" visas delningskortet: eyebrow "Husets delningskod", koden i Fraunces 24px med `letter-spacing: 2px` (`BJÖRK-14-2F`), förklaring att koden går att byta, och sekundärknapp "Dela länk". Under det textknappen "Hoppa över, bjud in senare".

**Valet är obligatoriskt.** Innan något är valt är "Nästa" inaktiv med hjälptexten *"Välj ett av alternativen"* under knappen — aldrig en gråad knapp utan förklaring. "Hoppa över" är en textknapp, inte ett tredje jämbördigt val: inbjudan kan skjutas upp, frågan kan inte.

## 20 · Nytt rum

Modal-header: "Avbryt" · "Nytt rum" · "Spara" (blek `#C4A98A` tills namnet har innehåll).

Fält: **Namn** (textfält, hjälptext "Kalla det vad ni kallar det hemma"), **Typ** (Kök / Badrum / Sovrum / Vardagsrum / Hall / Utomhus / Garage / Annat som wrappande pillar), **Våning** (Entréplan / Övervåning / Källare / Utomhus som rader, min-höjd 52px, rund markör).

Båda grupperna är radiogrupper i `fieldset` med legend. Typ som pillar för att de är många och korta; våning som rader för att de är få och ska gå att träffa med tummen. Primärknapp nederst: "Lägg till rummet".

Typ styr vad appen kan gissa om rummet; våning styr ordningen i Rum-listan.

## 21 · Redigera rum · borttagning blockerad

Samma formulär som skärm 20, rubrik "Ändra rum", "Spara" aktiv i terra.

Nederst — när rummet **har kopplade uppgifter** — en blockeringsruta: `1.5px solid #E3C6C0`, etikett "Går inte att ta bort än" i fara `#7A1F16`, och en förklaring som räknar upp exakt vad som hindrar ("Tvättstugan bär 1 åtgärd och 2 poster i Tidslinjen"). Under den listas de blockerande uppgifterna som Fack-rader med en "Flytta"-länk var, plus sekundärknappen "Flytta allt till ett annat rum".

"Ta bort rum" ligger kvar under rutan, men blekt (`#C4A98A`) **med förklaringen synlig ovanför**. En försvunnen knapp får folk att leta; en gråad utan skäl får dem att tro att appen är trasig.

Fara-färgen används bara på etiketten, aldrig som fyllning — rutan upplyser, den skriker inte.

**Viktigt besked i copyn:** historiken följer med när en uppgift flyttas till ett annat rum. Ingen ska behöva välja mellan att städa listan och att behålla vad man gjort.

## 22 · Ta bort rum · bekräftelse

Dialogen visas **bara när borttagning är möjlig** (inga kopplade uppgifter eller tidslinjeposter).

Overlay `rgba(28,24,16,.55)`, dialogkort ankrat mot nederkant, radius 18px, 20px padding. Rubrik "Ta bort Gillestugan?" i Fraunces 21px, sedan två meningar: vad som händer ("försvinner ur listan och ur Rum-fliken, går inte att ångra") och vad som **inte** påverkas ("Inga åtgärder och inga poster i Tidslinjen är kopplade till det"). Den andra meningen är den som gör beslutet lätt.

Knappar, i den här ordningen: **"Ja, ta bort rummet"** som ram i fara-färgen `#7A1F16`, sedan **"Behåll det"** som fylld grön primär. Den säkra vägen är den fyllda knappen — man ska kunna trycka fel utan att förlora något.

Kräver fokusfångst, och fokus ska landa på "Behåll det" när dialogen öppnas.

## 23 · Lägg till i Tidslinjen? · efter klarmarkering

Dialog som visas direkt när en uppgift markeras klar. Samma overlay och ankring som skärm 22.

Överst en grön bockad markör + "Klart · 14 juni". Rubrik "Lägg till i Tidslinjen?" och motiveringen: *"Om du fyller i det nu har ni det kvar när garantin ska användas — eller när huset ska säljas."*

Valfria fält: **Vad kostade det?** (belopp + "kr"), **Vem gjorde det?** (firma eller ni själva), samt två streckade pillar "+ Kvitto" och "+ Garanti".

Utgångar: primär "Spara i Tidslinjen", under den textknappen **"Hoppa över — bara markera klart"**.

**Alla fält är valfria.** Datum, rum och rubrik är redan ifyllda ur uppgiften, så tomt formulär + "Spara" ger fortfarande en giltig post. Motiveringen är vad som får folk att fylla i — inte "spara detaljer" utan *varför*. Hoppa över-texten säger vad den gör, så ingen tror att uppgiften inte blev klar.

## 24 · Lägg till manuellt

Fristående formulär, nåbart **oberoende av uppgiftsflödet** — från Tidslinjen (FAB) och från rumsdetaljens Historik-flik. För allt som hänt huset utanför appen.

Header "Ny post", ingress "För något som redan hänt huset — vare sig ni gjorde det eller inte."

**Posttypen väljs först**, som två radiokort:

- **Något ni gjorde** — "Kostnad, leverantör och garanti går att fylla i."
- **Något som hände huset** — "Storm, kommunen, en granne. Bara datum och vad."

Valet styr resten av formuläret: händelse-varianten **fäller ihop** kostnad, garanti, kvitto och foto. De fälten finns inte för en storm.

Sedan: **Vad hände?** (textfält), **När** + **Rum** sida vid sida, med hjälptexten *"Bara månad räcker. Ingen minns dagen."* För åtgärdstypen dessutom **Kostnad** och **Garanti till** (streckad tills ifylld), plus streckade pillar "+ Kvitto" och "+ Foto".

Månadsprecision är ett avsiktligt beslut: kravet på exakt datum är vad som gör att folk inte fyller i gammal historik alls.

---

# Interaktion och beteende

- **Navigering:** fyra flikar, tillståndet bevaras per flik. Rum är en flik *inuti* Plan, inte en femte huvudflik.
- **Onboarding:** fyra steg (17 · 18 · 19 · 3). Varje steg kommer förifyllt utifrån föregående — appen gissar, användaren rättar. Steg 3 kräver ett val innan Nästa aktiveras; övriga steg går att passera med det förifyllda.
- **Dumpflödet:** fritext → väntan/sortering (skärm 4) → förslag i Plans kö med streckad ram → godkänns i en klump, inte post för post.
- **Rumsborttagning:** har rummet kopplade uppgärder eller tidslinjeposter är borttagning blockerad (skärm 21) tills de flyttats — historiken följer med till det nya rummet. Är rummet tomt krävs bekräftelsedialogen (skärm 22).
- **Klarmarkering:** öppnar alltid Tidslinje-dialogen (skärm 23). Att hoppa över markerar ändå uppgiften klar — dialogen får aldrig blockera själva klarmarkeringen.
- **"Inte jag":** tar bort tilldelningen; åtgärden ligger kvar bekräftad i Plan. Ingen bekräftelsedialog.
- **Bekräftelse:** planen godkänns i en klump. Frågorna om hus och vanor ställs i onboarding, en gång — aldrig igen.
- **Modaler:** skärm 22 och 23 kräver fokusfångst och att fokus landar på den ofarliga knappen när dialogen öppnas.
- **Animationer:** inga utom väntan-spinnern och normala navigeringsövergångar. Appen ska kännas stillsam.
- **Tomma lägen:** varje lista har ett eget tomt läge som avlastar snarare än instruerar (se skärm 5).

# Tillstånd och data

Minsta datamodell som skärmarna kräver:

- **Hus:** adress, byggår, boyta, ort, **bostadstyp** (villa/radhus/lägenhet), **byggårsspann**, **klimatzon** (1–4), **delningskod**, rumslista (inne + huskropp)
- **Person:** namn, initial, avatarfärg, notisinställningar
- **Rum:** namn, typ (kök/badrum/sovrum/vardagsrum/hall/utomhus/garage/annat), våning (entréplan/övervåning/källare/utomhus)
- **Åtgärd:** rubrik, motivering, rum, prioritet, insats, tidsuppskattning, förarbetslista, tilldelade personer, avsändare (person eller appen), tillstånd (föreslagen / bekräftad / klar), skapad-datum
- **Tidslinjepost, typ åtgärd:** datum (månadsprecision räcker), rum, rubrik, kostnad, leverantör, garantidatum, kvitto, foton, utförare, **källa** (ur uppgift eller manuellt tillagd)
- **Tidslinjepost, typ händelse:** datum, rum, rubrik, noterad av
- **Rumsfakta:** nyckel, värde, källa/år, garantidatum, känd ja/nej

Rum behöver kunna räkna sina kopplade åtgärder och tidslinjeposter (för blockeringen i skärm 21), och en flytt av en uppgift till ett annat rum ska föra med sig dess tidslinjeposter.

**Bygg in kostnad, leverantör, garantidatum, kvitto och foton från dag ett.** Garantidatum går inte att rekonstruera i efterhand, och det är hela Tidslinjens värde.

# Designtokens

Se `BYGGREGLER.md` för den fullständiga listan med ytroller. Kort:

**Färger:** `#F5EFE4` bakgrund · `#FDFAF6` papper · `#EDE4D3` ljus ram · `#DDD2C2` ram · `#D9CFC4` starkare ram · `#2C2416` mörk/Röst · `#4A3F35` text · `#7A5E4C` svag text · `#A34E26` terra accent · `#3A5A40` grön/beslut · `#B7D2BC` ljusgrön på mörkt · `#C4A98A` streckad ram · `#7A1F16` fara · `#8A6410` varning

**Radius:** 6px kontroll (kryssruta, bock) · 10px fack · 14px beslut och fält · 18px papper och dialoger · 999px pill och avatarer · 40px telefonram (bara i skisserna). Inga andra värden.

**Typografi:** Fraunces 400 för rubriker och tal · DM Sans 400/500 för allt annat. 24–26px rubrik · 14px bröd · 13px sekundär · 12px meta · 10–11px etikett med 1,5–2px letter-spacing i versaler.

**Spacing:** 4 · 8 · 12 · 16 · 20 · 24

**Träffytor:** allt interaktivt minst 44px. Fokusring `3px solid #A34E26` med `2px` offset.

# Tillgänglighet

Löst i designen: kontrast ≥ 4.5:1, semantiska element, verkliga kryssrutor och radiogrupper i `fieldset` med legend, labels på alla fält, 44px träffytor, rem-baserad skalning testad mot 200 % text, färg aldrig som enda bärare, inaktiva knappar alltid med synlig förklaring till varför.

Måste lösas i kod: `aria-live` på väntan/sortering, fokusfångst i modaler (skärm 22 och 23) med fokus på den ofarliga knappen, `aria-current="page"` i navigeringen, `aria-label` på ikonknappar utan text, och att fokus flyttas till rubriken vid skärmbyte och vid varje onboardingsteg.

# Exempeldata

Fast profil, används i alla skärmar. Seeda med exakt detta — se `BYGGREGLER.md` avsnitt 6 för fullständiga värden.

Björkstigen 14, Uppsala · villa från 1974 · 132 m² · Sara (grön avatar S) och Karl (terra avatar K).

# Utanför det här handoffet

De här delarna är separata backend- och integrationsuppgifter. De ingår **inte** i UI-handoffet och ska inte byggas i stegen i `BUILD_PLAN.md` utan att beställaren säger till:

- **Databasen** — schema, migrationer och Neon-uppsättning. Datamodellen nedan beskriver vad UI:t behöver, inte hur tabellerna ska se ut.
- **AI-kategoriseringen** — anropet som tolkar fritextdumpen (skärm 3) till strukturerade förslag. Skärm 4 visar väntan; logiken bakom är en egen uppgift. Stubba den med fasta svar.
- **Moodboard-generering** (DALL-E) — finns inte i någon skärm i det här paketet.

Om ett steg tycks kräva något av dem: stubba, och säg till.

# Assets

Inga bildfiler. Ikonerna är inline SVG i designfilerna. Fonterna är Fraunces och DM Sans från Google Fonts.

# Filer

- `BYGGREGLER.md` — normativ spec: ytroller, regler, tokens, tillgänglighet, exempeldata
- `BUILD_PLAN.md` — byggordning i steg, med stoppunkter
- `design/Husplanen - Nya och förbättrade skärmar.dc.html` — alla 24 skärmar med noter
- `design/Husplanen - System, WCAG och UX-beslut.dc.html` — systemgrammatik, ikonspråket Vinjett, WCAG-genomgång
- `design/Husplanen - Designgranskning.dc.html` — den ursprungliga granskningen; bakgrund till varför besluten ser ut som de gör
- `design/support.js` — runtime som designfilerna behöver för att renderas i webbläsare
