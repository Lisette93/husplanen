@AGENTS.md

# Produktförståelse

## Vad Husplanen löser (och inte)

Kärnvärdet är att ge husägare en tillförlitlig, samlad plats för allt som rör huset — byggd på god husdata, inte bara struktur för strukturens skull. Det tar sig uttryck i flera lika viktiga delar, inte en enda huvudfunktion:

- Fånga upp vad som behöver göras, bryta ner det i en plan, och bli påmind i tid — för både engångsprojekt och återkommande sysslor (t.ex. soptunnan, brandvarnarbatteri).
- Ge kostnadstransparens tidigt — ungefärlig kostnad innan användaren bestämmer sig för att agera, inte bara i efterhand.
- Filtrera och prioritera utifrån vad användaren faktiskt har kapacitet för just nu — tid, ansträngning, och hur tråkig en uppgift känns, inte bara "vad är viktigast."
- Föreslå underhåll proaktivt baserat på mönster ("det här brukar behöva göras vart X år") snarare än att kräva att användaren själv håller koll på intervaller.
- Fördela ansvar aktivt mellan flera i hushållet — de allra flesta användare delar hushåll med en partner, så det här är en av produktens grundpelare, inte en sekundär funktion.

Tidslinjen är inte bara en av bottom-nav-flikarna — den är central. Den samlar husets historik (dokument, vad som gjorts och när) och måste vara **sökbar**, inte bara samlad — forskningen visar att även användare med ett fungerande fysiskt arkiv misslyckas för att de inte kan hitta rätt dokument när de behöver det. En digital tidslinje som bara samlar utan att vara sökbar löser inte problemet, den flyttar bara pärmen till skärmen.

Prioriteringslogik: uppgifter vägs mot brådska, risk för skada på huset, och vad som behövs i vardagen — inte bara en enkel att-göra-lista.

## Låst problemformulering (referens)

Den fullständiga, låsta problem statement: https://docs.google.com/document/d/1_2YgzXQAUjn2ynUSwu4T1z0vmwmrUWmSQ2hlD0EBRNQ/edit (låst 25 augusti 2026, kompletterad samma dag, baserad på tre synthetic-intervjuer (Erik, Birgitta, Sara) + fyra riktiga intervjuer D1–D4, plus uppföljningsfrågor till D1 och D2 om tidslinje/historik och återkommande sysslor). Sammanfattat: husägare bär idag ensamma ansvaret att komma ihåg, bedöma, prioritera och planera husunderhåll. Information om huset — kvitton, garantier, klart arbete, datum — sprids över mappar och mejl och blir oåtkomlig precis när den behövs som mest (försäkringsärenden, deklaration, husförsäljning). Befintliga verktyg misslyckas på samma grundläggande sätt: ingen tillräcklig överblick, ingen framdrivande varning i god tid — varken för stora projekt eller rutinsysslor som sophämtning — och ingen hjälp att bryta ner projekt i hanterbara steg.

**Validerat av forskningen (D1–D4):** minskad mental börda, överblick över flera underhållsuppgifter samtidigt, proaktiva påminnelser med god ledtid, nedbrytning av projekt i steg, delat hushållsansvar (alla fyra deltagare nämnde "vi" eller sin partner explicit), och sökbar underhållshistorik (D4: deras pärmsystem "fungerar ganska bra" men är svårt att söka i).

**Inte bekräftat av forskningen:** *aktiv tilldelning av ansvar* — mekaniken för hur ansvarsfördelning ska fungera i appen testades minimalt, mest baserat på forskarens egen kunskap från D1, inte på faktisk användartestning. **Relevant för Steg 8** (Karls vy och tilldelning): det är den svagast validerade delen av hela problemformuleringen — bygg den som designad, men den är ett rimligt ställe att vara extra lyhörd för om något känns fel senare.

Fritext är en inmatningskanal, inte löftet i sig — nedgraderad efter att datan inte bekräftade den som kärnvärde.

## Praktisk konsekvens för bygget

- Vid nya funktioner eller texter: fråga "hjälper detta med kostnad, tid/effort, mönsterigenkänning, prioritering, sökbar historik, eller delat ansvar — eller är det bara ett annat sätt att visa samma att-göra-lista?" Om det senare, är det troligen inte kärnvärde.
- Tidslinje-funktioner ska byggas med sökbarhet och långsiktig lagring i åtanke (flera år, sök på typ av åtgärd/rum/år) — inte bara en logg av avklarade uppgifter.
- Påminnelser för återkommande sysslor ska komma i god tid, inte bara på dagen — annars hinner användaren inte planera runt dem.
- Dela-funktioner ska sikta på aktiv tilldelning av ansvar, inte bara läsåtkomst till samma lista — annars löser det inte den mentala bördan att behöva påminna någon.
