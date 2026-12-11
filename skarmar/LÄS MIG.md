# Skärmdumpar

Sex kontaktkartor, en per avsnitt i designfilen:

- `1-nya-skarmar.png` — skärm 1–5
- `2-forbattrade-skarmar.png` — skärm 6–12
- `3-de-tre-som-saknades.png` — skärm 13–16
- `4-onboarding-steg-1-3.png` — skärm 17–19
- `5-rum-formular.png` — skärm 20–22
- `6-tidslinjen-ingangar.png` — skärm 23–24

**Bilderna är för människor, inte för implementationen.** Bygg efter `design/`-filerna och `docs/BYGGREGLER.md` — bilderna tappar hovertillstånd, exakta färgvärden och SVG-detaljer.

Två användningar de är bra för:

1. **Användartestet.** Skriv ut eller visa på skärm. De skärmar som är värda att testa innan bygget: **1** (Plan med kön), **5** (tomma läget — börja här och be personen säga vad hon skulle skriva), **15** (Tidslinjen — visa utan förklaring och lyssna på reaktionen), **16** (Karls vy — visa för någon som inte är hushållets planerare). Lägg till **17–19** om du vill testa om onboardingen känns för lång — fyra steg innan man får se något är gränsen.

2. **Jämförelse under bygget.** Ha rätt kontaktkarta öppen bredvid när ett steg i `docs/BUILD_PLAN.md` granskas.

Texten runt telefonerna på kartorna är svårläst mot vit bakgrund — den finns i klartext i `docs/DESIGN_HANDOFF.md` under respektive skärm.
