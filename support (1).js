<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<meta name="design_doc_mode" content="canvas">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;0,600;1,400&amp;family=DM+Sans:wght@400;500;700&amp;display=swap" rel="stylesheet">
<style>
  body { margin: 0; background: #1C1810; font-family: 'DM Sans', sans-serif; }
  a { color: #C4673A; }
  a:hover { color: #E8926A; }
</style>
</helmet>

<div style="padding: 48px 40px 80px; display: flex; flex-direction: column; gap: 56px; background: #1C1810; min-height: 100vh">

  <header style="max-width: 62em; display: flex; flex-direction: column; gap: 12px">
    <div style="font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #C4673A; font-weight: 500">Husplanen · skisser efter granskningen</div>
    <h1 style="font-family: 'Fraunces', serif; font-weight: 400; font-size: 34px; line-height: 1.15; color: #F5EFE4; margin: 0">Saknade skärmar, plus omarbetade versioner av de befintliga</h1>
    <p style="font-size: 14.5px; line-height: 1.6; color: #C4A98A; margin: 0">Allt nedan följer de rättade tokens: textfärger <span style="font-family: ui-monospace, monospace">#A34E26</span> / <span style="font-family: ui-monospace, monospace">#7A5E4C</span>, fyra radius (8 / 14 / 18 / pill), spacing 4–8–12–16–24, grön fyllning = mitt val, terra = AI och accent, streckad ram = väntar på ett mänskligt beslut, nav med etiketter och 48px träffytor. Varje skärm har en not om vad som ändrats och varför.</p>
  </header>

  <section style="display: flex; flex-direction: column; gap: 20px">
    <h2 style="font-family: 'Fraunces', serif; font-weight: 400; font-size: 24px; color: #F5EFE4; margin: 0; border-top: 1px solid #3A3226; padding-top: 20px">Nya skärmar</h2>

    <div style="display: flex; flex-wrap: wrap; gap: 32px; align-items: flex-start">

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">1 · Plan med bekräftelsekö</div>
        <div style="width: 320px; background: #F5EFE4; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5)">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px 16px; min-height: 664px; display: flex; flex-direction: column">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px">
              <span style="font-family: 'Fraunces', serif; font-size: 14px; color: #4A3F35">Husplanen</span>
              <span style="font-size: 13px; color: #A34E26; font-weight: 500; padding: 12px 0">+ Lägg till</span>
            </div>
            <div style="display: flex; gap: 24px; border-bottom: 1px solid #D9CFC4; margin-bottom: 20px">
              <span style="font-size: 15px; color: #2C2416; font-weight: 500; padding: 0 0 10px; border-bottom: 2px solid #A34E26; display: flex; align-items: center; gap: 6px">Åtgärder <span style="background: #A34E26; color: #FDFAF6; font-size: 11px; font-weight: 700; border-radius: 999px; min-width: 18px; height: 18px; display: inline-flex; align-items: center; justify-content: center; padding: 0 5px">3</span></span>
              <span style="font-size: 15px; color: #7A5E4C; padding-bottom: 10px">Rum</span>
            </div>
            <div style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #A34E26; font-weight: 500; margin-bottom: 6px">Alla rum</div>
            <h3 style="font-family: 'Fraunces', serif; font-size: 24px; font-weight: 400; color: #2C2416; margin: 0 0 4px">Alla åtgärder.</h3>
            <p style="font-size: 13px; color: #7A5E4C; margin: 0 0 20px">8 planerade · 3 väntar på dig</p>

            <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 8px">Väntar på bekräftelse</div>

            <div style="border: 1.5px dashed #C4A98A; border-radius: 18px; padding: 16px; margin-bottom: 8px; background: rgba(253,250,246,.4)">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px">
                <span style="width: 22px; height: 22px; border-radius: 999px; background: #A34E26; color: #FDFAF6; font-size: 10px; font-weight: 700; display: flex; align-items: center; justify-content: center">K</span>
                <span style="font-size: 11px; letter-spacing: 1px; text-transform: uppercase; color: #7A5E4C; font-weight: 500">Karl la till · igår</span>
              </div>
              <div style="font-family: 'Fraunces', serif; font-size: 18px; color: #2C2416; margin-bottom: 6px">Kranen i badrummet droppar</div>
              <p style="font-size: 13px; line-height: 1.55; color: #4A3F35; margin: 0 0 12px"><strong style="color: #2C2416">Därför:</strong> droppande kran ger fuktskador i skåpet under. Husplanen föreslår Badrum · Gör snart.</p>
              <div style="display: flex; gap: 8px">
                <button style="flex: 1; min-height: 44px; background: #3A5A40; color: #F5EFE4; border: none; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500">Bekräfta</button>
                <button style="min-height: 44px; padding: 0 18px; background: transparent; color: #7A5E4C; border: 1.5px solid #D9CFC4; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 14px">Ändra</button>
              </div>
            </div>

            <div style="border: 1.5px dashed #C4A98A; border-radius: 18px; padding: 14px 16px; margin-bottom: 8px; display: flex; align-items: center; gap: 12px; background: rgba(253,250,246,.4)">
              <span style="width: 22px; height: 22px; border-radius: 999px; background: #A34E26; color: #FDFAF6; font-size: 10px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0">K</span>
              <div style="flex: 1">
                <div style="font-size: 14px; font-weight: 500; color: #2C2416">Rensa hängrännan</div>
                <div style="font-size: 12px; color: #7A5E4C">Utomhus · Gör snart</div>
              </div>
              <span style="font-size: 20px; color: #7A5E4C; padding: 12px 4px">›</span>
            </div>
            <div style="font-size: 13px; color: #A34E26; font-weight: 500; padding: 10px 0 20px">Visa den tredje →</div>

            <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 8px">Gör snart</div>
            <div style="background: #FDFAF6; border-radius: 18px; padding: 14px 16px; margin-bottom: 8px; display: flex; gap: 12px; align-items: flex-start">
              <span style="width: 9px; height: 9px; border-radius: 999px; background: #A34E26; margin-top: 6px; flex-shrink: 0"></span>
              <div style="flex: 1">
                <div style="font-size: 14px; font-weight: 500; color: #2C2416; margin-bottom: 2px">Takläcka vid skorsten</div>
                <div style="display: flex; align-items: center; justify-content: space-between">
                  <span style="font-size: 12px; color: #7A5E4C">Gör snart · Tak · Hantverkare</span>
                  <span style="width: 22px; height: 22px; border-radius: 999px; background: #3A5A40; color: #F5EFE4; font-size: 10px; font-weight: 500; display: flex; align-items: center; justify-content: center">S</span>
                </div>
              </div>
            </div>
            <div style="background: #FDFAF6; border-radius: 18px; padding: 14px 16px; display: flex; gap: 12px; align-items: flex-start">
              <span style="width: 9px; height: 9px; border-radius: 999px; background: #A34E26; margin-top: 6px; flex-shrink: 0"></span>
              <div style="flex: 1">
                <div style="font-size: 14px; font-weight: 500; color: #2C2416; margin-bottom: 2px">Dränering runt huset</div>
                <div style="display: flex; align-items: center; justify-content: space-between">
                  <span style="font-size: 12px; color: #7A5E4C">Gör snart · Utomhus · Hantverkare</span>
                  <span style="width: 22px; height: 22px; border-radius: 999px; background: #3A5A40; color: #F5EFE4; font-size: 10px; font-weight: 500; display: flex; align-items: center; justify-content: center">S</span>
                </div>
              </div>
            </div>

            <div style="margin-top: auto; padding-top: 16px; border-top: 1px solid #EDE4D3; display: flex; justify-content: space-between">
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 15.9C3 15.3 3.3 14.6 3.8 14.2 7.4 11.3 12.9 6.9 15.1 5.2 15.6 4.8 16.4 4.8 16.9 5.2 19.1 6.9 24.7 11.3 28.2 14.2 28.7 14.6 29 15.3 28.8 15.9"></path><path d="M6.6 13.6C6.4 17.6 6.5 22.4 6.8 25.6"></path><path d="M25.4 13.6C25.6 17.6 25.5 22.4 25.2 25.6"></path><path d="M16 20.8C14.5 19.5 12.6 18.3 12.7 16.5 12.8 15.2 13.8 14.4 15 14.5 15.5 14.5 16 14.9 16 14.9 16 14.9 16.5 14.4 17.1 14.5 18.3 14.5 19.3 15.3 19.3 16.6 19.3 18.4 17.5 19.5 16 20.8"></path><path d="M2.6 27.6C2.4 26 3.6 24.6 5.2 24.6 6.6 24.6 7.6 25.4 8 26.4 8.6 25.2 10 24.6 11.2 25.2"></path><path d="M20.8 25.2C22 24.6 23.4 25.2 24 26.4 24.4 25.4 25.4 24.6 26.8 24.6 28.4 24.6 29.6 26 29.4 27.6"></path><path d="M2.6 27.8C11.6 28.4 20.4 28.4 29.4 27.8"></path></svg><span style="font-size: 10px">Hem</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #3A5A40; font-weight: 500; position: relative"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.4 5.4C7 5.5 6 5.8 5.8 6.4 5.2 9.2 5.4 23.4 5.9 26.4 9.6 27 16.4 26.9 19.6 26.4"></path><path d="M23.6 15.6C23.9 12 23.9 8.2 23.5 6.4 23.3 5.8 22.4 5.5 21 5.4"></path><path d="M10.8 8.2C10.2 8.2 9.8 7.6 9.9 6.4 10 5.2 10.8 4.6 12 4.6 15.4 4.4 17.4 4.5 19.4 4.6 20.6 4.7 21.2 5.4 21.2 6.6 21.2 7.8 20.8 8.3 20.2 8.3 17 8.6 14 8.6 10.8 8.2"></path><path d="M10 13.6C10.9 13.5 11.6 14.1 11.6 15 11.6 16 11 16.6 10 16.6 9.1 16.6 8.5 16 8.5 15.1 8.5 14.2 9.1 13.6 10 13.6"></path><path d="M9 15.2C9.6 15.8 10 16.4 10.3 16.8 11.2 15.4 12.2 14 13.2 13"></path><path d="M14.4 15.2C16.2 15 18.6 15.1 20.4 15.2"></path><path d="M10 19.6C10.9 19.5 11.6 20.1 11.6 21 11.6 22 11 22.6 10 22.6 9.1 22.6 8.5 22 8.5 21.1 8.5 20.2 9.1 19.6 10 19.6"></path><path d="M14.4 21.2C15.8 21 17.4 21.1 18.8 21.2"></path><path d="M18.8 27.2C19.2 25.8 19.6 24.4 20 23.6 22.4 21 25.4 18 27.2 16.2 28 16.4 29.2 17.6 29.4 18.4 27.6 20.4 24.6 23.4 22 26 21.2 26.4 19.8 26.9 18.8 27.2"></path><path d="M25.4 17.6C26.2 18.2 27.2 19.2 27.8 20"></path></svg><span style="font-size: 10px">Plan</span><span style="position: absolute; top: -1px; right: 14px; width: 8px; height: 8px; border-radius: 999px; background: #A34E26"></span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.4 3.6C6.2 12 6.6 20 6.4 28.4" stroke-dasharray="0.1 3.2"></path><path d="M6.4 6.4C7.5 6.4 8.2 7.1 8.2 8.1 8.2 9.1 7.5 9.8 6.4 9.8 5.4 9.8 4.7 9.1 4.7 8.1 4.7 7.1 5.4 6.4 6.4 6.4"></path><path d="M6.4 14.3C7.5 14.3 8.2 15 8.2 16 8.2 17 7.5 17.7 6.4 17.7 5.4 17.7 4.7 17 4.7 16 4.7 15 5.4 14.3 6.4 14.3"></path><path d="M6.4 22.2C7.5 22.2 8.2 22.9 8.2 23.9 8.2 24.9 7.5 25.6 6.4 25.6 5.4 25.6 4.7 24.9 4.7 23.9 4.7 22.9 5.4 22.2 6.4 22.2"></path><path d="M13 5.6C17 5.4 22.4 5.5 26 5.7 26.4 6.6 26.5 9.4 26.1 10.4 22.6 10.7 17 10.8 13 10.6 11.8 9.8 10.8 8.9 10 8.1 10.8 7.3 11.8 6.4 13 5.6"></path><path d="M13 13.5C16.4 13.3 21 13.4 24 13.6 24.4 14.5 24.5 17.3 24.1 18.3 21.1 18.6 16.4 18.7 13 18.5 11.8 17.7 10.8 16.8 10 16 10.8 15.2 11.8 14.3 13 13.5"></path><path d="M13 21.4C15.8 21.2 19.6 21.3 22 21.5 22.4 22.4 22.5 25.2 22.1 26.2 19.7 26.5 15.8 26.6 13 26.4 11.8 25.6 10.8 24.7 10 23.9 10.8 23.1 11.8 22.2 13 21.4"></path></svg><span style="font-size: 10px">Tidslinje</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9.4C6 8.4 6 5.6 7 4.4 7.6 3.7 8.8 3.7 9.4 4.4 10.4 5.6 10.4 8.4 9.4 9.4"></path><path d="M13.4 9.4C12.4 8.4 12.4 5.6 13.4 4.4 14 3.7 15.2 3.7 15.8 4.4 16.8 5.6 16.8 8.4 15.8 9.4"></path><path d="M19.8 9.4C18.8 8.4 18.8 5.6 19.8 4.4 20.4 3.7 21.6 3.7 22.2 4.4 23.2 5.6 23.2 8.4 22.2 9.4"></path><path d="M25.2 9.4C24.2 8.4 24.2 5.6 25.2 4.4 25.8 3.7 27 3.7 27.6 4.4 28.6 5.6 28.6 8.4 27.6 9.4"></path><path d="M4.4 9.2C4.2 12.6 4.3 24 4.7 27.4 10.4 28 21.6 28 27.3 27.4 27.7 24 27.8 12.6 27.6 9.2 20 8.6 12 8.6 4.4 9.2"></path><path d="M4.6 13.6C11 13.2 21 13.3 27.4 13.6"></path><rect x="8" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="8" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="21.4" width="2.6" height="2.6" rx="0.7"></rect></svg><span style="font-size: 10px">Kalender</span></span>
            </div>
          </div>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Kön ligger i Plan, inte i en egen flik.</strong> Streckad ram = inte bekräftat än, med avsändare istället för AI-etikett. Räknaren finns på tre ställen (flik, underrubrik, nav-bricka) så Karin ser den utan att leta. Den första posten är expanderad så mönstret lärs in; resten är komprimerade rader.</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">2 · Uppgiftsdetalj — utan planerarrätt</div>
        <div style="width: 320px; background: #F5EFE4; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5)">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px 16px; min-height: 664px; display: flex; flex-direction: column">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px">
              <span style="font-size: 14px; color: #7A5E4C; padding: 12px 0">← Tillbaka</span>
              <span style="font-size: 13px; color: #A34E26; font-weight: 500; padding: 12px 0">Kök →</span>
            </div>
            <div style="display: flex; gap: 8px; margin-bottom: 10px">
              <span style="background: #EDE4D3; color: #4A3F35; font-size: 11px; font-weight: 500; padding: 5px 10px; border-radius: 999px">Kan vänta</span>
              <span style="background: #EDE4D3; color: #4A3F35; font-size: 11px; font-weight: 500; padding: 5px 10px; border-radius: 999px">Medel insats</span>
            </div>
            <h3 style="font-family: 'Fraunces', serif; font-size: 24px; font-weight: 400; color: #2C2416; margin: 0 0 6px; line-height: 1.2">Byta ut diskmaskin</h3>
            <p style="font-size: 13px; color: #7A5E4C; margin: 0 0 20px">2–3 timmar · Kan vänta · Kök</p>

            <div style="background: #FDFAF6; border: 1.5px solid #D9CFC4; border-radius: 14px; padding: 12px 14px; margin-bottom: 12px; display: flex; align-items: center; gap: 12px">
              <div style="display: flex">
                <span style="width: 30px; height: 30px; border-radius: 999px; background: #A34E26; color: #FDFAF6; font-size: 12px; font-weight: 500; display: flex; align-items: center; justify-content: center">K</span>
                <span style="width: 30px; height: 30px; border-radius: 999px; background: #3A5A40; color: #F5EFE4; font-size: 12px; font-weight: 500; display: flex; align-items: center; justify-content: center; margin-left: -10px">S</span>
              </div>
              <div style="flex: 1">
                <div style="font-size: 11px; letter-spacing: .5px; text-transform: uppercase; color: #7A5E4C">Ni gör den tillsammans</div>
                <div style="font-size: 14px; color: #2C2416; font-weight: 500">Karl och Sara</div>
              </div>
            </div>

            <div style="border: 1.5px dashed #C4A98A; border-radius: 14px; padding: 14px; margin-bottom: 20px; display: flex; gap: 10px; align-items: flex-start">
              <span style="width: 20px; height: 20px; border-radius: 999px; border: 1.5px solid #7A5E4C; color: #7A5E4C; font-size: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px">i</span>
              <p style="font-size: 13px; line-height: 1.55; color: #4A3F35; margin: 0"><strong style="color: #2C2416">Sara planerar den här.</strong> Du kan göra den och markera den klar. <span style="color: #A34E26; font-weight: 500; text-decoration: underline">Föreslå en ändring</span></p>
            </div>

            <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 10px">Varför</div>
            <p style="font-size: 14px; line-height: 1.6; color: #4A3F35; margin: 0 0 20px">Nuvarande maskin läcker vid botten och riskerar fuktskador på golvet. Byt innan det blir ett större problem.</p>

            <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 4px">Förarbete</div>
            <label style="display: flex; align-items: center; gap: 12px; min-height: 44px; border-bottom: 1px solid #EDE4D3; font-size: 14px; color: #4A3F35"><span style="width: 24px; height: 24px; border-radius: 8px; border: 1.5px solid #C4A98A; flex-shrink: 0"></span>Stäng av vatten och el</label>
            <label style="display: flex; align-items: center; gap: 12px; min-height: 44px; border-bottom: 1px solid #EDE4D3; font-size: 14px; color: #4A3F35"><span style="width: 24px; height: 24px; border-radius: 8px; border: 1.5px solid #C4A98A; flex-shrink: 0"></span>Mät mått för ny maskin</label>
            <label style="display: flex; align-items: center; gap: 12px; min-height: 44px; border-bottom: 1px solid #EDE4D3; font-size: 14px; color: #4A3F35"><span style="width: 24px; height: 24px; border-radius: 8px; border: 1.5px solid #C4A98A; flex-shrink: 0"></span>Beställ leverans</label>

            <div style="margin-top: auto; padding-top: 24px; display: flex; flex-direction: column; gap: 8px">
              <button style="min-height: 52px; background: #3A5A40; color: #F5EFE4; border: none; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 500">Markera klar ✓</button>
              <button style="min-height: 48px; background: transparent; color: #4A3F35; border: 1.5px solid #D9CFC4; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 14px">Boka en tid</button>
            </div>
          </div>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Begränsningen står i klarspråk istället för som gråad knapp.</strong> "Ändra"-länken vid tilldelning och "Ändra prioritet eller rum" är borta; kvar finns det alla får göra — markera klar och boka tid — plus en väg framåt ("Föreslå en ändring") så att gränsen inte blir en vägg.</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">3 · Onboarding steg 4 · första dumpen</div>
        <div style="width: 320px; background: #F5EFE4; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5)">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px 16px; min-height: 664px; display: flex; flex-direction: column">
            <div style="display: flex; gap: 6px; margin-bottom: 24px">
              <span style="flex: 1; height: 3px; border-radius: 2px; background: #3A5A40"></span>
              <span style="flex: 1; height: 3px; border-radius: 2px; background: #3A5A40"></span>
              <span style="flex: 1; height: 3px; border-radius: 2px; background: #3A5A40"></span>
              <span style="flex: 1; height: 3px; border-radius: 2px; background: #A34E26"></span>
            </div>
            <div style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #A34E26; font-weight: 500; margin-bottom: 6px">Steg 4 av 4</div>
            <h3 style="font-family: 'Fraunces', serif; font-size: 26px; font-weight: 400; color: #2C2416; margin: 0 0 8px; line-height: 1.2">Är det något du<br>redan vet?</h3>
            <p style="font-size: 14px; line-height: 1.6; color: #7A5E4C; margin: 0 0 20px">Skriv av dig. En sak per rad, slarvigt går bra — vi sorterar och frågar om resten sen.</p>

            <div style="background: #FDFAF6; border: 1.5px solid #D9CFC4; border-radius: 14px; padding: 14px; min-height: 168px; display: flex; flex-direction: column; gap: 8px; font-size: 14px; line-height: 1.5; color: #2C2416">
              <span>taket läcker vid skorsten när det regnar mycket</span>
              <span>diskmaskinen läcker</span>
              <span>måla staketet nån gång</span>
              <span style="color: #7A5E4C; border-left: 2px solid #A34E26; padding-left: 6px; margin-left: -8px">rensa stuprören före hösten|</span>
            </div>

            <div style="display: flex; align-items: center; gap: 8px; margin: 12px 0 20px">
              <span style="font-size: 12px; color: #7A5E4C; flex: 1">4 saker · vi hittar rum och ordning åt dig</span>
              <span style="min-height: 44px; display: flex; align-items: center; font-size: 13px; color: #A34E26; font-weight: 500">Prata in istället</span>
            </div>

            <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 10px">Vanligt i en villa från 1970-talet</div>
            <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px">
              <span style="min-height: 40px; display: inline-flex; align-items: center; padding: 0 14px; border-radius: 999px; border: 1.5px solid #D9CFC4; background: #FDFAF6; font-size: 13px; color: #4A3F35">+ Kolla dränering</span>
              <span style="min-height: 40px; display: inline-flex; align-items: center; padding: 0 14px; border-radius: 999px; border: 1.5px solid #D9CFC4; background: #FDFAF6; font-size: 13px; color: #4A3F35">+ Serva värmepump</span>
              <span style="min-height: 40px; display: inline-flex; align-items: center; padding: 0 14px; border-radius: 999px; border: 1.5px solid #D9CFC4; background: #FDFAF6; font-size: 13px; color: #4A3F35">+ Byta filter</span>
            </div>

            <div style="margin-top: auto; display: flex; flex-direction: column; gap: 8px">
              <button style="min-height: 52px; background: #3A5A40; color: #F5EFE4; border: none; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 500">Sortera mina 4 saker →</button>
              <span style="min-height: 44px; display: flex; align-items: center; justify-content: center; font-size: 13px; color: #7A5E4C">Jag börjar tomt</span>
            </div>
          </div>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Steget som gör den första planen igenkännbar.</strong> Fritextdumpen introduceras som ingång, husdatan används redan här (förslagen är villa-1970-specifika), och knappen leder rakt in i Bekräfta-stegaren — så "3 av 8" får en förklarad början. Hoppbart för den som hellre bara vill se.</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">4 · AI sorterar (väntetillstånd)</div>
        <div style="width: 320px; background: #3A5A40; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5)">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px 32px; min-height: 664px; display: flex; flex-direction: column; justify-content: center; gap: 24px">
            <div style="display: flex; flex-direction: column; align-items: center; gap: 20px">
              <span style="width: 64px; height: 64px; border-radius: 999px; border: 2px solid #B7D2BC; border-top-color: #F5EFE4; display: block"></span>
              <h3 style="font-family: 'Fraunces', serif; font-size: 24px; font-weight: 400; color: #F5EFE4; margin: 0; text-align: center; line-height: 1.25">Vi sorterar dina<br>4 saker.</h3>
              <p style="font-size: 14px; line-height: 1.6; color: #B7D2BC; margin: 0; text-align: center; max-width: 15em">Vi läser texten, gissar rum och lägger dem i en rimlig ordning. Du får bekräfta varje sak sen.</p>
            </div>
            <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 8px">
              <div style="display: flex; align-items: center; gap: 10px; background: rgba(245,239,228,.14); border-radius: 14px; padding: 12px 14px; font-size: 13px; color: #F5EFE4"><span style="width: 20px; height: 20px; border-radius: 999px; background: #F5EFE4; color: #3A5A40; font-size: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0">✓</span>Läst 4 rader</div>
              <div style="display: flex; align-items: center; gap: 10px; background: rgba(245,239,228,.14); border-radius: 14px; padding: 12px 14px; font-size: 13px; color: #F5EFE4"><span style="width: 20px; height: 20px; border-radius: 999px; background: #F5EFE4; color: #3A5A40; font-size: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0">✓</span>Hittat rum för 3 av 4</div>
              <div style="display: flex; align-items: center; gap: 10px; background: rgba(245,239,228,.14); border-radius: 14px; padding: 12px 14px; font-size: 13px; color: #B7D2BC"><span style="width: 20px; height: 20px; border-radius: 999px; border: 1.5px solid #B7D2BC; flex-shrink: 0"></span>Sätter ordning efter årstid</div>
            </div>
            <span style="min-height: 44px; display: flex; align-items: center; justify-content: center; font-size: 13px; color: #B7D2BC; margin-top: 8px">Avbryt</span>
          </div>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Väntan som bevisar att något görs.</strong> Tre konkreta steg istället för en anonym spinner — det är här förtroendet för husdatan byggs, och "3 av 4" förbereder att en gissning kan saknas. Grön yta används som "systemet arbetar", samma yta som klarmarkeringen i Tidslinjen.</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">5 · Plan tom · första dagen</div>
        <div style="width: 320px; background: #F5EFE4; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5)">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px 16px; min-height: 664px; display: flex; flex-direction: column">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px">
              <span style="font-family: 'Fraunces', serif; font-size: 14px; color: #4A3F35">Husplanen</span>
              <span style="font-size: 13px; color: #A34E26; font-weight: 500; padding: 12px 0">+ Lägg till</span>
            </div>
            <div style="display: flex; gap: 24px; border-bottom: 1px solid #D9CFC4; margin-bottom: 20px">
              <span style="font-size: 15px; color: #2C2416; font-weight: 500; padding-bottom: 10px; border-bottom: 2px solid #A34E26">Åtgärder</span>
              <span style="font-size: 15px; color: #7A5E4C; padding-bottom: 10px">Rum</span>
            </div>
            <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 20px; padding-bottom: 40px">
              <div style="display: flex; gap: 8px">
                <span style="width: 40px; height: 40px; border-radius: 14px; border: 1.5px dashed #C4A98A"></span>
                <span style="width: 40px; height: 40px; border-radius: 14px; border: 1.5px dashed #C4A98A"></span>
                <span style="width: 40px; height: 40px; border-radius: 14px; border: 1.5px dashed #C4A98A"></span>
              </div>
              <h3 style="font-family: 'Fraunces', serif; font-size: 24px; font-weight: 400; color: #2C2416; margin: 0; line-height: 1.25">Planen är tom.<br>Det är helt okej.</h3>
              <p style="font-size: 14px; line-height: 1.6; color: #7A5E4C; margin: 0">Släng in det första du kommer på — en droppande kran, en tanke om taket. Vi föreslår rum och ordning, du bekräftar.</p>
              <div style="display: flex; flex-direction: column; gap: 8px">
                <button style="min-height: 52px; background: #3A5A40; color: #F5EFE4; border: none; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 500">Dumpa något →</button>
                <button style="min-height: 48px; background: transparent; color: #4A3F35; border: 1.5px solid #D9CFC4; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 14px">Se vad som är vanligt i din villa</button>
              </div>
            </div>
            <div style="margin-top: auto; padding-top: 16px; border-top: 1px solid #EDE4D3; display: flex; justify-content: space-between">
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 15.9C3 15.3 3.3 14.6 3.8 14.2 7.4 11.3 12.9 6.9 15.1 5.2 15.6 4.8 16.4 4.8 16.9 5.2 19.1 6.9 24.7 11.3 28.2 14.2 28.7 14.6 29 15.3 28.8 15.9"></path><path d="M6.6 13.6C6.4 17.6 6.5 22.4 6.8 25.6"></path><path d="M25.4 13.6C25.6 17.6 25.5 22.4 25.2 25.6"></path><path d="M16 20.8C14.5 19.5 12.6 18.3 12.7 16.5 12.8 15.2 13.8 14.4 15 14.5 15.5 14.5 16 14.9 16 14.9 16 14.9 16.5 14.4 17.1 14.5 18.3 14.5 19.3 15.3 19.3 16.6 19.3 18.4 17.5 19.5 16 20.8"></path><path d="M2.6 27.6C2.4 26 3.6 24.6 5.2 24.6 6.6 24.6 7.6 25.4 8 26.4 8.6 25.2 10 24.6 11.2 25.2"></path><path d="M20.8 25.2C22 24.6 23.4 25.2 24 26.4 24.4 25.4 25.4 24.6 26.8 24.6 28.4 24.6 29.6 26 29.4 27.6"></path><path d="M2.6 27.8C11.6 28.4 20.4 28.4 29.4 27.8"></path></svg><span style="font-size: 10px">Hem</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #3A5A40; font-weight: 500"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.4 5.4C7 5.5 6 5.8 5.8 6.4 5.2 9.2 5.4 23.4 5.9 26.4 9.6 27 16.4 26.9 19.6 26.4"></path><path d="M23.6 15.6C23.9 12 23.9 8.2 23.5 6.4 23.3 5.8 22.4 5.5 21 5.4"></path><path d="M10.8 8.2C10.2 8.2 9.8 7.6 9.9 6.4 10 5.2 10.8 4.6 12 4.6 15.4 4.4 17.4 4.5 19.4 4.6 20.6 4.7 21.2 5.4 21.2 6.6 21.2 7.8 20.8 8.3 20.2 8.3 17 8.6 14 8.6 10.8 8.2"></path><path d="M10 13.6C10.9 13.5 11.6 14.1 11.6 15 11.6 16 11 16.6 10 16.6 9.1 16.6 8.5 16 8.5 15.1 8.5 14.2 9.1 13.6 10 13.6"></path><path d="M9 15.2C9.6 15.8 10 16.4 10.3 16.8 11.2 15.4 12.2 14 13.2 13"></path><path d="M14.4 15.2C16.2 15 18.6 15.1 20.4 15.2"></path><path d="M10 19.6C10.9 19.5 11.6 20.1 11.6 21 11.6 22 11 22.6 10 22.6 9.1 22.6 8.5 22 8.5 21.1 8.5 20.2 9.1 19.6 10 19.6"></path><path d="M14.4 21.2C15.8 21 17.4 21.1 18.8 21.2"></path><path d="M18.8 27.2C19.2 25.8 19.6 24.4 20 23.6 22.4 21 25.4 18 27.2 16.2 28 16.4 29.2 17.6 29.4 18.4 27.6 20.4 24.6 23.4 22 26 21.2 26.4 19.8 26.9 18.8 27.2"></path><path d="M25.4 17.6C26.2 18.2 27.2 19.2 27.8 20"></path></svg><span style="font-size: 10px">Plan</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.4 3.6C6.2 12 6.6 20 6.4 28.4" stroke-dasharray="0.1 3.2"></path><path d="M6.4 6.4C7.5 6.4 8.2 7.1 8.2 8.1 8.2 9.1 7.5 9.8 6.4 9.8 5.4 9.8 4.7 9.1 4.7 8.1 4.7 7.1 5.4 6.4 6.4 6.4"></path><path d="M6.4 14.3C7.5 14.3 8.2 15 8.2 16 8.2 17 7.5 17.7 6.4 17.7 5.4 17.7 4.7 17 4.7 16 4.7 15 5.4 14.3 6.4 14.3"></path><path d="M6.4 22.2C7.5 22.2 8.2 22.9 8.2 23.9 8.2 24.9 7.5 25.6 6.4 25.6 5.4 25.6 4.7 24.9 4.7 23.9 4.7 22.9 5.4 22.2 6.4 22.2"></path><path d="M13 5.6C17 5.4 22.4 5.5 26 5.7 26.4 6.6 26.5 9.4 26.1 10.4 22.6 10.7 17 10.8 13 10.6 11.8 9.8 10.8 8.9 10 8.1 10.8 7.3 11.8 6.4 13 5.6"></path><path d="M13 13.5C16.4 13.3 21 13.4 24 13.6 24.4 14.5 24.5 17.3 24.1 18.3 21.1 18.6 16.4 18.7 13 18.5 11.8 17.7 10.8 16.8 10 16 10.8 15.2 11.8 14.3 13 13.5"></path><path d="M13 21.4C15.8 21.2 19.6 21.3 22 21.5 22.4 22.4 22.5 25.2 22.1 26.2 19.7 26.5 15.8 26.6 13 26.4 11.8 25.6 10.8 24.7 10 23.9 10.8 23.1 11.8 22.2 13 21.4"></path></svg><span style="font-size: 10px">Tidslinje</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9.4C6 8.4 6 5.6 7 4.4 7.6 3.7 8.8 3.7 9.4 4.4 10.4 5.6 10.4 8.4 9.4 9.4"></path><path d="M13.4 9.4C12.4 8.4 12.4 5.6 13.4 4.4 14 3.7 15.2 3.7 15.8 4.4 16.8 5.6 16.8 8.4 15.8 9.4"></path><path d="M19.8 9.4C18.8 8.4 18.8 5.6 19.8 4.4 20.4 3.7 21.6 3.7 22.2 4.4 23.2 5.6 23.2 8.4 22.2 9.4"></path><path d="M25.2 9.4C24.2 8.4 24.2 5.6 25.2 4.4 25.8 3.7 27 3.7 27.6 4.4 28.6 5.6 28.6 8.4 27.6 9.4"></path><path d="M4.4 9.2C4.2 12.6 4.3 24 4.7 27.4 10.4 28 21.6 28 27.3 27.4 27.7 24 27.8 12.6 27.6 9.2 20 8.6 12 8.6 4.4 9.2"></path><path d="M4.6 13.6C11 13.2 21 13.3 27.4 13.6"></path><rect x="8" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="8" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="21.4" width="2.6" height="2.6" rx="0.7"></rect></svg><span style="font-size: 10px">Kalender</span></span>
            </div>
          </div>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Tomt läge som inte skäller.</strong> Rubriken avlastar ("det är helt okej"), en primär väg in (dumpa) och en för den som vill se vad appen kan innan hon ger den något — Karin respektive Simon. Streckade platshållare återanvänder samma "inte ifyllt än"-grammatik.</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">6 · Hem · inget brådskar</div>
        <div style="width: 320px; background: #F5EFE4; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5)">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px 16px; min-height: 664px; display: flex; flex-direction: column">
            <div style="display: flex; align-items: center; justify-content: space-between">
              <span style="font-family: 'Fraunces', serif; font-size: 15px; color: #2C2416">Husplanen</span>
              <span style="width: 36px; height: 36px; border-radius: 999px; background: #3A5A40; color: #F5EFE4; font-size: 13px; display: flex; align-items: center; justify-content: center">S</span>
            </div>
            <div style="font-size: 12px; color: #A34E26; margin: 4px 0 24px">Söndag 14 juni</div>
            <div style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 8px">Hemma just nu</div>
            <h3 style="font-family: 'Fraunces', serif; font-size: 26px; font-weight: 400; color: #2C2416; margin: 0 0 8px; line-height: 1.25">Inget brådskar<br>den här veckan.</h3>
            <p style="font-size: 14px; line-height: 1.6; color: #7A5E4C; margin: 0 0 24px">Ni är i fas. Nästa sak vaknar i augusti, inför hösten.</p>

            <div style="background: #EDE4D3; border-radius: 18px; padding: 18px; margin-bottom: 24px">
              <div style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 10px">Sedan i maj</div>
              <div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 4px">
                <span style="font-family: 'Fraunces', serif; font-size: 32px; color: #3A5A40">4</span>
                <span style="font-size: 14px; color: #4A3F35">saker avklarade</span>
              </div>
              <p style="font-size: 13px; line-height: 1.5; color: #4A3F35; margin: 0 0 14px">Dräneringen, diskmaskinen och två småsaker. Allt ligger i Tidslinjen.</p>
              <button style="min-height: 44px; width: 100%; background: transparent; border: 1.5px solid #C4A98A; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 14px; color: #4A3F35">Se i Tidslinjen</button>
            </div>

            <div style="border: 1.5px dashed #C4A98A; border-radius: 18px; padding: 16px">
              <div style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #A34E26; font-weight: 500; margin-bottom: 8px">Husplanen föreslår</div>
              <div style="font-family: 'Fraunces', serif; font-size: 18px; color: #2C2416; margin-bottom: 6px">Boka takbesiktning till augusti</div>
              <p style="font-size: 13px; line-height: 1.55; color: #4A3F35; margin: 0 0 12px"><strong style="color: #2C2416">Därför:</strong> hantverkare är fullbokade i september. Bokar du nu får du välja tid.</p>
              <div style="display: flex; gap: 8px">
                <button style="flex: 1; min-height: 44px; background: #3A5A40; color: #F5EFE4; border: none; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500">Lägg i planen</button>
                <button style="min-height: 44px; padding: 0 18px; background: transparent; color: #7A5E4C; border: 1.5px solid #D9CFC4; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 14px">Inte nu</button>
              </div>
            </div>

            <div style="margin-top: auto; padding-top: 16px; border-top: 1px solid #EDE4D3; display: flex; justify-content: space-between">
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #3A5A40; font-weight: 500"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 15.9C3 15.3 3.3 14.6 3.8 14.2 7.4 11.3 12.9 6.9 15.1 5.2 15.6 4.8 16.4 4.8 16.9 5.2 19.1 6.9 24.7 11.3 28.2 14.2 28.7 14.6 29 15.3 28.8 15.9"></path><path d="M6.6 13.6C6.4 17.6 6.5 22.4 6.8 25.6"></path><path d="M25.4 13.6C25.6 17.6 25.5 22.4 25.2 25.6"></path><path d="M16 20.8C14.5 19.5 12.6 18.3 12.7 16.5 12.8 15.2 13.8 14.4 15 14.5 15.5 14.5 16 14.9 16 14.9 16 14.9 16.5 14.4 17.1 14.5 18.3 14.5 19.3 15.3 19.3 16.6 19.3 18.4 17.5 19.5 16 20.8"></path><path d="M2.6 27.6C2.4 26 3.6 24.6 5.2 24.6 6.6 24.6 7.6 25.4 8 26.4 8.6 25.2 10 24.6 11.2 25.2"></path><path d="M20.8 25.2C22 24.6 23.4 25.2 24 26.4 24.4 25.4 25.4 24.6 26.8 24.6 28.4 24.6 29.6 26 29.4 27.6"></path><path d="M2.6 27.8C11.6 28.4 20.4 28.4 29.4 27.8"></path></svg><span style="font-size: 10px">Hem</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.4 5.4C7 5.5 6 5.8 5.8 6.4 5.2 9.2 5.4 23.4 5.9 26.4 9.6 27 16.4 26.9 19.6 26.4"></path><path d="M23.6 15.6C23.9 12 23.9 8.2 23.5 6.4 23.3 5.8 22.4 5.5 21 5.4"></path><path d="M10.8 8.2C10.2 8.2 9.8 7.6 9.9 6.4 10 5.2 10.8 4.6 12 4.6 15.4 4.4 17.4 4.5 19.4 4.6 20.6 4.7 21.2 5.4 21.2 6.6 21.2 7.8 20.8 8.3 20.2 8.3 17 8.6 14 8.6 10.8 8.2"></path><path d="M10 13.6C10.9 13.5 11.6 14.1 11.6 15 11.6 16 11 16.6 10 16.6 9.1 16.6 8.5 16 8.5 15.1 8.5 14.2 9.1 13.6 10 13.6"></path><path d="M9 15.2C9.6 15.8 10 16.4 10.3 16.8 11.2 15.4 12.2 14 13.2 13"></path><path d="M14.4 15.2C16.2 15 18.6 15.1 20.4 15.2"></path><path d="M10 19.6C10.9 19.5 11.6 20.1 11.6 21 11.6 22 11 22.6 10 22.6 9.1 22.6 8.5 22 8.5 21.1 8.5 20.2 9.1 19.6 10 19.6"></path><path d="M14.4 21.2C15.8 21 17.4 21.1 18.8 21.2"></path><path d="M18.8 27.2C19.2 25.8 19.6 24.4 20 23.6 22.4 21 25.4 18 27.2 16.2 28 16.4 29.2 17.6 29.4 18.4 27.6 20.4 24.6 23.4 22 26 21.2 26.4 19.8 26.9 18.8 27.2"></path><path d="M25.4 17.6C26.2 18.2 27.2 19.2 27.8 20"></path></svg><span style="font-size: 10px">Plan</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.4 3.6C6.2 12 6.6 20 6.4 28.4" stroke-dasharray="0.1 3.2"></path><path d="M6.4 6.4C7.5 6.4 8.2 7.1 8.2 8.1 8.2 9.1 7.5 9.8 6.4 9.8 5.4 9.8 4.7 9.1 4.7 8.1 4.7 7.1 5.4 6.4 6.4 6.4"></path><path d="M6.4 14.3C7.5 14.3 8.2 15 8.2 16 8.2 17 7.5 17.7 6.4 17.7 5.4 17.7 4.7 17 4.7 16 4.7 15 5.4 14.3 6.4 14.3"></path><path d="M6.4 22.2C7.5 22.2 8.2 22.9 8.2 23.9 8.2 24.9 7.5 25.6 6.4 25.6 5.4 25.6 4.7 24.9 4.7 23.9 4.7 22.9 5.4 22.2 6.4 22.2"></path><path d="M13 5.6C17 5.4 22.4 5.5 26 5.7 26.4 6.6 26.5 9.4 26.1 10.4 22.6 10.7 17 10.8 13 10.6 11.8 9.8 10.8 8.9 10 8.1 10.8 7.3 11.8 6.4 13 5.6"></path><path d="M13 13.5C16.4 13.3 21 13.4 24 13.6 24.4 14.5 24.5 17.3 24.1 18.3 21.1 18.6 16.4 18.7 13 18.5 11.8 17.7 10.8 16.8 10 16 10.8 15.2 11.8 14.3 13 13.5"></path><path d="M13 21.4C15.8 21.2 19.6 21.3 22 21.5 22.4 22.4 22.5 25.2 22.1 26.2 19.7 26.5 15.8 26.6 13 26.4 11.8 25.6 10.8 24.7 10 23.9 10.8 23.1 11.8 22.2 13 21.4"></path></svg><span style="font-size: 10px">Tidslinje</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9.4C6 8.4 6 5.6 7 4.4 7.6 3.7 8.8 3.7 9.4 4.4 10.4 5.6 10.4 8.4 9.4 9.4"></path><path d="M13.4 9.4C12.4 8.4 12.4 5.6 13.4 4.4 14 3.7 15.2 3.7 15.8 4.4 16.8 5.6 16.8 8.4 15.8 9.4"></path><path d="M19.8 9.4C18.8 8.4 18.8 5.6 19.8 4.4 20.4 3.7 21.6 3.7 22.2 4.4 23.2 5.6 23.2 8.4 22.2 9.4"></path><path d="M25.2 9.4C24.2 8.4 24.2 5.6 25.2 4.4 25.8 3.7 27 3.7 27.6 4.4 28.6 5.6 28.6 8.4 27.6 9.4"></path><path d="M4.4 9.2C4.2 12.6 4.3 24 4.7 27.4 10.4 28 21.6 28 27.3 27.4 27.7 24 27.8 12.6 27.6 9.2 20 8.6 12 8.6 4.4 9.2"></path><path d="M4.6 13.6C11 13.2 21 13.3 27.4 13.6"></path><rect x="8" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="8" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="21.4" width="2.6" height="2.6" rx="0.7"></rect></svg><span style="font-size: 10px">Kalender</span></span>
            </div>
          </div>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Belöningen för att ha varit i fas.</strong> Det är appens starkaste ögonblick och fanns inte i skisserna. Framåtblicken ("vaknar i augusti") gör att lugnet känns kontrollerat snarare än som att appen slutat fungera — och förslaget visar samma streckade komponent i sitt lugnaste läge, med "Inte nu" som fullvärdigt val.</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">7 · Hushåll · ändra behörighet</div>
        <div style="width: 320px; height: 700px; background: #F5EFE4; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5); position: relative">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px; opacity: .5">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px">
              <span style="font-size: 14px; color: #7A5E4C">← Tillbaka</span>
              <span style="font-family: 'Fraunces', serif; font-size: 14px; color: #4A3F35">Husplanen</span>
            </div>
            <h3 style="font-family: 'Fraunces', serif; font-size: 26px; font-weight: 400; color: #2C2416; margin: 0 0 4px">Ert hushåll</h3>
            <p style="font-size: 13px; color: #7A5E4C; margin: 0 0 20px">Alla som planerar och tar hand om huset tillsammans.</p>
            <div style="background: #FDFAF6; border: 1.5px solid #D9CFC4; border-radius: 18px; padding: 14px; display: flex; gap: 12px">
              <span style="width: 36px; height: 36px; border-radius: 999px; background: #A34E26; color: #FDFAF6; font-size: 13px; font-weight: 500; display: flex; align-items: center; justify-content: center">K</span>
              <div>
                <div style="font-size: 14px; font-weight: 500; color: #2C2416">Karl</div>
                <div style="font-size: 12px; color: #7A5E4C">Kan dumpa och markera sina egna klara</div>
              </div>
            </div>
          </div>
          <div style="position: absolute; inset: 0; background: rgba(28,24,16,.45)"></div>
          <div style="position: absolute; left: 0; right: 0; bottom: 0; background: #F5EFE4; border-radius: 18px 18px 0 0; padding: 12px 20px 24px">
            <span style="display: block; width: 36px; height: 4px; border-radius: 2px; background: #C4A98A; margin: 0 auto 18px"></span>
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 4px">
              <span style="width: 40px; height: 40px; border-radius: 999px; background: #A34E26; color: #FDFAF6; font-size: 14px; font-weight: 500; display: flex; align-items: center; justify-content: center">K</span>
              <div>
                <div style="font-family: 'Fraunces', serif; font-size: 20px; color: #2C2416">Karl</div>
                <div style="font-size: 12px; color: #7A5E4C">Medlem sedan mars · 1 pågående</div>
              </div>
            </div>
            <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin: 20px 0 8px">Behörighet</div>

            <label style="display: flex; gap: 12px; align-items: flex-start; background: #FDFAF6; border: 1.5px solid #3A5A40; border-radius: 14px; padding: 14px; margin-bottom: 8px">
              <span style="width: 22px; height: 22px; border-radius: 999px; border: 1.5px solid #3A5A40; background: #3A5A40; color: #F5EFE4; font-size: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0">✓</span>
              <span style="flex: 1">
                <span style="display: block; font-size: 14px; font-weight: 500; color: #2C2416; margin-bottom: 2px">Medlem</span>
                <span style="display: block; font-size: 12.5px; line-height: 1.5; color: #4A3F35">Kan dumpa uppgifter och markera sina egna klara. Det hen dumpar hamnar hos en planerare för bekräftelse.</span>
              </span>
            </label>

            <label style="display: flex; gap: 12px; align-items: flex-start; background: #FDFAF6; border: 1.5px solid #D9CFC4; border-radius: 14px; padding: 14px; margin-bottom: 16px">
              <span style="width: 22px; height: 22px; border-radius: 999px; border: 1.5px solid #C4A98A; flex-shrink: 0"></span>
              <span style="flex: 1">
                <span style="display: block; font-size: 14px; font-weight: 500; color: #2C2416; margin-bottom: 2px">Kan planera</span>
                <span style="display: block; font-size: 12.5px; line-height: 1.5; color: #4A3F35">Får dessutom bekräfta förslag, ändra prioritet och rum, och tilldela uppgifter till andra.</span>
              </span>
            </label>

            <button style="width: 100%; min-height: 52px; background: #3A5A40; color: #F5EFE4; border: none; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 500">Spara behörighet</button>
            <span style="display: flex; align-items: center; justify-content: center; min-height: 44px; margin-top: 4px; font-size: 13px; color: #A34E26; font-weight: 500">Ta bort ur hushållet</span>
          </div>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Här utövas rollogiken — skärmen fanns inte.</strong> Två roller som speglar modellen (Medlem / Kan planera) med behörigheten i klarspråk istället för som tagg, så att den som ger bort rätten förstår vad hon ger bort. "Kan tilldelas" är borta: det gäller alla. Destruktiv åtgärd sist, med eget träffområde.</p>
      </div>

    </div>
  </section>

  <section style="display: flex; flex-direction: column; gap: 20px">
    <h2 style="font-family: 'Fraunces', serif; font-weight: 400; font-size: 24px; color: #F5EFE4; margin: 0; border-top: 1px solid #3A3226; padding-top: 20px">Förbättrade versioner av befintliga skärmar</h2>

    <div style="display: flex; flex-wrap: wrap; gap: 32px; align-items: flex-start">

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">8 · Hem</div>
        <div style="width: 320px; background: #F5EFE4; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5); position: relative">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px 16px; min-height: 700px; display: flex; flex-direction: column">
            <div style="display: flex; align-items: center; justify-content: space-between">
              <span style="font-family: 'Fraunces', serif; font-size: 15px; color: #2C2416">Husplanen</span>
              <span style="width: 36px; height: 36px; border-radius: 999px; background: #3A5A40; color: #F5EFE4; font-size: 13px; display: flex; align-items: center; justify-content: center; position: relative">S</span>
            </div>
            <div style="font-size: 12px; color: #A34E26; margin: 4px 0 24px">Torsdag 27 augusti</div>

            <div style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 8px">Hemma just nu</div>
            <h3 style="font-family: 'Fraunces', serif; font-size: 25px; font-weight: 400; color: #2C2416; margin: 0 0 8px; line-height: 1.25">Du behöver inte<br>göra allt på en gång.</h3>
            <p style="font-size: 14px; line-height: 1.6; color: #7A5E4C; margin: 0 0 20px">En sak är viktig före hösten. Resten har vi lagt i en rimlig ordning.</p>

            <div style="background: #EDE4D3; border-radius: 18px; padding: 18px; margin-bottom: 24px">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px">
                <span style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #A34E26; font-weight: 500">01 · Börja här</span>
                <span style="background: #FDFAF6; border-radius: 999px; padding: 5px 10px; font-size: 11px; color: #4A3F35">Före hösten</span>
              </div>
              <div style="font-family: 'Fraunces', serif; font-size: 20px; color: #2C2416; margin-bottom: 8px">Takläcka vid skorsten</div>
              <p style="font-size: 13px; line-height: 1.55; color: #4A3F35; margin: 0 0 8px"><strong style="color: #2C2416">Därför:</strong> vatteninträngning kan ge fuktskador. Taket går före de andra projekten.</p>
              <div style="font-size: 12px; color: #7A5E4C; margin-bottom: 14px">Gör snart · Stor insats · Hantverkare</div>
              <button style="width: 100%; min-height: 48px; background: #3A5A40; color: #F5EFE4; border: none; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500">Se åtgärden →</button>
            </div>

            <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 10px">Vad hinner du idag?</div>
            <div style="display: flex; gap: 8px; margin-bottom: 20px">
              <span style="min-height: 44px; flex: 1; display: flex; align-items: center; justify-content: center; border-radius: 999px; border: 1.5px solid #D9CFC4; background: #FDFAF6; font-size: 13px; color: #4A3F35">20 min</span>
              <span style="min-height: 44px; flex: 1; display: flex; align-items: center; justify-content: center; border-radius: 999px; border: 1.5px solid #3A5A40; background: #3A5A40; font-size: 13px; color: #F5EFE4; font-weight: 500">En kväll</span>
              <span style="min-height: 44px; flex: 1; display: flex; align-items: center; justify-content: center; border-radius: 999px; border: 1.5px solid #D9CFC4; background: #FDFAF6; font-size: 13px; color: #4A3F35">En helg</span>
            </div>

            <h4 style="font-family: 'Fraunces', serif; font-size: 19px; font-weight: 400; color: #2C2416; margin: 0 0 2px">Tre saker som ryms i en kväll.</h4>
            <p style="font-size: 12px; color: #7A5E4C; margin: 0 0 8px">Efter takläckan, i tur och ordning</p>

            <div style="display: flex; align-items: center; gap: 12px; min-height: 56px; border-bottom: 1px solid #EDE4D3">
              <span style="font-family: 'Fraunces', serif; font-style: italic; color: #A34E26; font-size: 14px">02</span>
              <div style="flex: 1"><div style="font-size: 14px; color: #2C2416; font-weight: 500">Rensa stuprör</div><div style="font-size: 12px; color: #7A5E4C">Bra före höstregnen</div></div>
              <span style="font-size: 13px; color: #7A5E4C">20 min</span>
            </div>
            <div style="display: flex; align-items: center; gap: 12px; min-height: 56px; border-bottom: 1px solid #EDE4D3">
              <span style="font-family: 'Fraunces', serif; font-style: italic; color: #A34E26; font-size: 14px">03</span>
              <div style="flex: 1"><div style="font-size: 14px; color: #2C2416; font-weight: 500">Byta ut diskmaskin</div><div style="font-size: 12px; color: #7A5E4C">Kök · med Karl</div></div>
              <span style="font-size: 13px; color: #7A5E4C">2 tim</span>
            </div>
            <div style="display: flex; align-items: center; gap: 12px; min-height: 56px">
              <span style="font-family: 'Fraunces', serif; font-style: italic; color: #A34E26; font-size: 14px">04</span>
              <div style="flex: 1"><div style="font-size: 14px; color: #2C2416; font-weight: 500">Täta fönster i hallen</div><div style="font-size: 12px; color: #7A5E4C">Liten insats · själv</div></div>
              <span style="font-size: 13px; color: #7A5E4C">45 min</span>
            </div>
            <div style="height: 72px; flex-shrink: 0"></div>

            <div style="margin-top: auto; padding-top: 16px; border-top: 1px solid #EDE4D3; display: flex; justify-content: space-between">
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #3A5A40; font-weight: 500"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 15.9C3 15.3 3.3 14.6 3.8 14.2 7.4 11.3 12.9 6.9 15.1 5.2 15.6 4.8 16.4 4.8 16.9 5.2 19.1 6.9 24.7 11.3 28.2 14.2 28.7 14.6 29 15.3 28.8 15.9"></path><path d="M6.6 13.6C6.4 17.6 6.5 22.4 6.8 25.6"></path><path d="M25.4 13.6C25.6 17.6 25.5 22.4 25.2 25.6"></path><path d="M16 20.8C14.5 19.5 12.6 18.3 12.7 16.5 12.8 15.2 13.8 14.4 15 14.5 15.5 14.5 16 14.9 16 14.9 16 14.9 16.5 14.4 17.1 14.5 18.3 14.5 19.3 15.3 19.3 16.6 19.3 18.4 17.5 19.5 16 20.8"></path><path d="M2.6 27.6C2.4 26 3.6 24.6 5.2 24.6 6.6 24.6 7.6 25.4 8 26.4 8.6 25.2 10 24.6 11.2 25.2"></path><path d="M20.8 25.2C22 24.6 23.4 25.2 24 26.4 24.4 25.4 25.4 24.6 26.8 24.6 28.4 24.6 29.6 26 29.4 27.6"></path><path d="M2.6 27.8C11.6 28.4 20.4 28.4 29.4 27.8"></path></svg><span style="font-size: 10px">Hem</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C; position: relative"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.4 5.4C7 5.5 6 5.8 5.8 6.4 5.2 9.2 5.4 23.4 5.9 26.4 9.6 27 16.4 26.9 19.6 26.4"></path><path d="M23.6 15.6C23.9 12 23.9 8.2 23.5 6.4 23.3 5.8 22.4 5.5 21 5.4"></path><path d="M10.8 8.2C10.2 8.2 9.8 7.6 9.9 6.4 10 5.2 10.8 4.6 12 4.6 15.4 4.4 17.4 4.5 19.4 4.6 20.6 4.7 21.2 5.4 21.2 6.6 21.2 7.8 20.8 8.3 20.2 8.3 17 8.6 14 8.6 10.8 8.2"></path><path d="M10 13.6C10.9 13.5 11.6 14.1 11.6 15 11.6 16 11 16.6 10 16.6 9.1 16.6 8.5 16 8.5 15.1 8.5 14.2 9.1 13.6 10 13.6"></path><path d="M9 15.2C9.6 15.8 10 16.4 10.3 16.8 11.2 15.4 12.2 14 13.2 13"></path><path d="M14.4 15.2C16.2 15 18.6 15.1 20.4 15.2"></path><path d="M10 19.6C10.9 19.5 11.6 20.1 11.6 21 11.6 22 11 22.6 10 22.6 9.1 22.6 8.5 22 8.5 21.1 8.5 20.2 9.1 19.6 10 19.6"></path><path d="M14.4 21.2C15.8 21 17.4 21.1 18.8 21.2"></path><path d="M18.8 27.2C19.2 25.8 19.6 24.4 20 23.6 22.4 21 25.4 18 27.2 16.2 28 16.4 29.2 17.6 29.4 18.4 27.6 20.4 24.6 23.4 22 26 21.2 26.4 19.8 26.9 18.8 27.2"></path><path d="M25.4 17.6C26.2 18.2 27.2 19.2 27.8 20"></path></svg><span style="font-size: 10px">Plan</span><span style="position: absolute; top: -1px; right: 14px; width: 8px; height: 8px; border-radius: 999px; background: #A34E26"></span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.4 3.6C6.2 12 6.6 20 6.4 28.4" stroke-dasharray="0.1 3.2"></path><path d="M6.4 6.4C7.5 6.4 8.2 7.1 8.2 8.1 8.2 9.1 7.5 9.8 6.4 9.8 5.4 9.8 4.7 9.1 4.7 8.1 4.7 7.1 5.4 6.4 6.4 6.4"></path><path d="M6.4 14.3C7.5 14.3 8.2 15 8.2 16 8.2 17 7.5 17.7 6.4 17.7 5.4 17.7 4.7 17 4.7 16 4.7 15 5.4 14.3 6.4 14.3"></path><path d="M6.4 22.2C7.5 22.2 8.2 22.9 8.2 23.9 8.2 24.9 7.5 25.6 6.4 25.6 5.4 25.6 4.7 24.9 4.7 23.9 4.7 22.9 5.4 22.2 6.4 22.2"></path><path d="M13 5.6C17 5.4 22.4 5.5 26 5.7 26.4 6.6 26.5 9.4 26.1 10.4 22.6 10.7 17 10.8 13 10.6 11.8 9.8 10.8 8.9 10 8.1 10.8 7.3 11.8 6.4 13 5.6"></path><path d="M13 13.5C16.4 13.3 21 13.4 24 13.6 24.4 14.5 24.5 17.3 24.1 18.3 21.1 18.6 16.4 18.7 13 18.5 11.8 17.7 10.8 16.8 10 16 10.8 15.2 11.8 14.3 13 13.5"></path><path d="M13 21.4C15.8 21.2 19.6 21.3 22 21.5 22.4 22.4 22.5 25.2 22.1 26.2 19.7 26.5 15.8 26.6 13 26.4 11.8 25.6 10.8 24.7 10 23.9 10.8 23.1 11.8 22.2 13 21.4"></path></svg><span style="font-size: 10px">Tidslinje</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9.4C6 8.4 6 5.6 7 4.4 7.6 3.7 8.8 3.7 9.4 4.4 10.4 5.6 10.4 8.4 9.4 9.4"></path><path d="M13.4 9.4C12.4 8.4 12.4 5.6 13.4 4.4 14 3.7 15.2 3.7 15.8 4.4 16.8 5.6 16.8 8.4 15.8 9.4"></path><path d="M19.8 9.4C18.8 8.4 18.8 5.6 19.8 4.4 20.4 3.7 21.6 3.7 22.2 4.4 23.2 5.6 23.2 8.4 22.2 9.4"></path><path d="M25.2 9.4C24.2 8.4 24.2 5.6 25.2 4.4 25.8 3.7 27 3.7 27.6 4.4 28.6 5.6 28.6 8.4 27.6 9.4"></path><path d="M4.4 9.2C4.2 12.6 4.3 24 4.7 27.4 10.4 28 21.6 28 27.3 27.4 27.7 24 27.8 12.6 27.6 9.2 20 8.6 12 8.6 4.4 9.2"></path><path d="M4.6 13.6C11 13.2 21 13.3 27.4 13.6"></path><rect x="8" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="8" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="21.4" width="2.6" height="2.6" rx="0.7"></rect></svg><span style="font-size: 10px">Kalender</span></span>
            </div>
          </div>
          <span style="position: absolute; bottom: 80px; right: 16px; width: 56px; height: 56px; border-radius: 999px; background: #A34E26; color: #FDFAF6; display: flex; align-items: center; justify-content: center; font-size: 26px; box-shadow: 0 8px 20px rgba(163,78,38,.4)">＋</span>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Tidsfiltret driver nu listan.</strong> Rubriken svarar på valet ("Tre saker som ryms i en kväll") — det är skärmens mest avlastande funktion och var tidigare dekor. Numreringen börjar på 01 på hero-kortet så ordningen blir läsbar, "Därför"-raden är explicit, och notisbrickan på avatar + Plan visar att tre saker väntar på bekräftelse. FAB:en är 56px och betyder alltid <em>dumpa</em>.</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">9 · Bekräfta uppgift</div>
        <div style="width: 320px; background: #F5EFE4; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5)">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px 24px; min-height: 700px; display: flex; flex-direction: column">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px">
              <span style="min-height: 44px; display: flex; align-items: center; font-size: 18px; color: #7A5E4C">✕</span>
              <span style="font-size: 13px; color: #4A3F35">3 av 8</span>
            </div>
            <div style="height: 4px; background: #D9CFC4; border-radius: 2px; margin-bottom: 24px"><div style="height: 100%; width: 38%; background: #A34E26; border-radius: 2px"></div></div>

            <div style="font-size: 11px; letter-spacing: 1px; text-transform: uppercase; color: #7A5E4C; margin-bottom: 8px">Från din dump i onboardingen</div>
            <div style="font-family: 'Fraunces', serif; font-size: 22px; color: #2C2416; line-height: 1.3; padding-bottom: 14px; border-bottom: 1.5px dashed #C4A98A; margin-bottom: 8px">"diskmaskinen läcker"</div>
            <p style="font-size: 13px; line-height: 1.55; color: #4A3F35; margin: 0 0 20px"><strong style="color: #2C2416">Därför Kök och Gör snart:</strong> läckage nära golv ger fuktskador snabbt, och maskinen står i köket enligt dina rum.</p>

            <div style="font-size: 12px; color: #7A5E4C; font-weight: 500; margin-bottom: 8px">Vilket rum?</div>
            <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px">
              <span style="min-height: 44px; display: inline-flex; align-items: center; padding: 0 16px; border-radius: 999px; border: 1.5px solid #3A5A40; background: #3A5A40; color: #F5EFE4; font-size: 13px; font-weight: 500">Kök</span>
              <span style="min-height: 44px; display: inline-flex; align-items: center; padding: 0 16px; border-radius: 999px; border: 1.5px solid #D9CFC4; background: #FDFAF6; color: #4A3F35; font-size: 13px">Badrum</span>
              <span style="min-height: 44px; display: inline-flex; align-items: center; padding: 0 16px; border-radius: 999px; border: 1.5px solid #D9CFC4; background: #FDFAF6; color: #4A3F35; font-size: 13px">Hall</span>
              <span style="min-height: 44px; display: inline-flex; align-items: center; padding: 0 16px; border-radius: 999px; border: 1.5px solid #D9CFC4; background: #FDFAF6; color: #4A3F35; font-size: 13px">Annat</span>
            </div>

            <div style="font-size: 12px; color: #7A5E4C; font-weight: 500; margin-bottom: 8px">Hur bråttom?</div>
            <div style="display: flex; gap: 8px; margin-bottom: 20px">
              <span style="min-height: 44px; flex: 1; display: flex; align-items: center; justify-content: center; border-radius: 999px; border: 1.5px solid #3A5A40; background: #3A5A40; color: #F5EFE4; font-size: 13px; font-weight: 500">Gör snart</span>
              <span style="min-height: 44px; flex: 1; display: flex; align-items: center; justify-content: center; border-radius: 999px; border: 1.5px solid #D9CFC4; background: #FDFAF6; color: #4A3F35; font-size: 13px">Kan vänta</span>
              <span style="min-height: 44px; flex: 1; display: flex; align-items: center; justify-content: center; border-radius: 999px; border: 1.5px solid #D9CFC4; background: #FDFAF6; color: #4A3F35; font-size: 13px">Ingen brådska</span>
            </div>

            <div style="font-size: 12px; color: #7A5E4C; font-weight: 500; margin-bottom: 8px">Vem gör det?</div>
            <div style="display: flex; flex-wrap: wrap; gap: 8px">
              <span style="min-height: 44px; display: inline-flex; align-items: center; padding: 0 16px; border-radius: 999px; border: 1.5px solid #3A5A40; background: #3A5A40; color: #F5EFE4; font-size: 13px; font-weight: 500">Bestäm senare</span>
              <span style="min-height: 44px; display: inline-flex; align-items: center; padding: 0 16px; border-radius: 999px; border: 1.5px solid #D9CFC4; background: #FDFAF6; color: #4A3F35; font-size: 13px">Jag</span>
              <span style="min-height: 44px; display: inline-flex; align-items: center; padding: 0 16px; border-radius: 999px; border: 1.5px solid #D9CFC4; background: #FDFAF6; color: #4A3F35; font-size: 13px">Karl</span>
            </div>

            <div style="margin-top: auto; padding-top: 24px; display: flex; flex-direction: column; gap: 4px">
              <button style="min-height: 52px; background: #3A5A40; color: #F5EFE4; border: none; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 500">Bekräfta →</button>
              <span style="min-height: 44px; display: flex; align-items: center; justify-content: center; font-size: 13px; color: #7A5E4C">Hoppa över den här</span>
            </div>
          </div>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Gissningen förklaras istället för att märkas med superscript.</strong> Den lilla "Föreslaget"-taggen (9px, terra på sand — 2,9:1) är ersatt av en "Därför"-rad över fälten; förvalt = grön fyllning, precis som allt annat valt i appen. Användarens egen råtext står kvar i citattecken så man känner igen vad man skrev, och alla chips har 44px träffyta. Prioritetsorden är samma tre som i Plan.</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">10 · Uppgiftsdetalj · som planerare</div>
        <div style="width: 320px; background: #F5EFE4; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5)">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px 16px; min-height: 700px; display: flex; flex-direction: column">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px">
              <span style="font-size: 14px; color: #7A5E4C; padding: 12px 0">← Tillbaka</span>
              <span style="font-size: 13px; color: #A34E26; font-weight: 500; padding: 12px 0">Kök →</span>
            </div>
            <div style="display: flex; gap: 8px; margin-bottom: 10px">
              <span style="background: #EDE4D3; color: #4A3F35; font-size: 11px; font-weight: 500; padding: 5px 10px; border-radius: 999px">Kan vänta</span>
              <span style="background: #EDE4D3; color: #4A3F35; font-size: 11px; font-weight: 500; padding: 5px 10px; border-radius: 999px">Medel insats</span>
            </div>
            <h3 style="font-family: 'Fraunces', serif; font-size: 24px; font-weight: 400; color: #2C2416; margin: 0 0 6px; line-height: 1.2">Byta ut diskmaskin</h3>
            <p style="font-size: 13px; color: #7A5E4C; margin: 0 0 20px">2–3 timmar · Kan vänta · Kök</p>

            <div style="background: #FDFAF6; border: 1.5px solid #D9CFC4; border-radius: 14px; padding: 10px 14px; margin-bottom: 20px; display: flex; align-items: center; gap: 12px">
              <div style="display: flex">
                <span style="width: 30px; height: 30px; border-radius: 999px; background: #A34E26; color: #FDFAF6; font-size: 12px; font-weight: 500; display: flex; align-items: center; justify-content: center">K</span>
                <span style="width: 30px; height: 30px; border-radius: 999px; background: #3A5A40; color: #F5EFE4; font-size: 12px; font-weight: 500; display: flex; align-items: center; justify-content: center; margin-left: -10px">S</span>
              </div>
              <div style="flex: 1">
                <div style="font-size: 11px; letter-spacing: .5px; text-transform: uppercase; color: #7A5E4C">Tilldelad till</div>
                <div style="font-size: 14px; color: #2C2416; font-weight: 500">Karl och Sara</div>
              </div>
              <span style="min-height: 44px; display: flex; align-items: center; font-size: 13px; color: #A34E26; font-weight: 500">Ändra</span>
            </div>

            <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 10px">Varför</div>
            <p style="font-size: 14px; line-height: 1.6; color: #4A3F35; margin: 0 0 20px">Nuvarande maskin läcker vid botten och riskerar fuktskador på golvet. Byt innan det blir ett större problem.</p>

            <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 4px">Förarbete</div>
            <label style="display: flex; align-items: center; gap: 12px; min-height: 44px; border-bottom: 1px solid #EDE4D3; font-size: 14px; color: #4A3F35"><span style="width: 24px; height: 24px; border-radius: 8px; border: 1.5px solid #3A5A40; background: #3A5A40; color: #F5EFE4; font-size: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0">✓</span><span style="text-decoration: line-through; color: #7A5E4C">Stäng av vatten och el</span></label>
            <label style="display: flex; align-items: center; gap: 12px; min-height: 44px; border-bottom: 1px solid #EDE4D3; font-size: 14px; color: #4A3F35"><span style="width: 24px; height: 24px; border-radius: 8px; border: 1.5px solid #C4A98A; flex-shrink: 0"></span>Mät mått för ny maskin</label>
            <label style="display: flex; align-items: center; gap: 12px; min-height: 44px; border-bottom: 1px solid #EDE4D3; font-size: 14px; color: #4A3F35"><span style="width: 24px; height: 24px; border-radius: 8px; border: 1.5px solid #C4A98A; flex-shrink: 0"></span>Beställ leverans och installation</label>

            <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin: 20px 0 4px">Verktyg &amp; material</div>
            <div style="display: flex; align-items: center; gap: 10px; min-height: 40px; font-size: 14px; color: #4A3F35; border-bottom: 1px solid #EDE4D3"><span style="width: 28px; height: 28px; border-radius: 8px; background: #EDE4D3; flex-shrink: 0"></span>Skiftnyckel</div>
            <div style="display: flex; align-items: center; gap: 10px; min-height: 40px; font-size: 14px; color: #4A3F35"><span style="width: 28px; height: 28px; border-radius: 8px; background: #EDE4D3; flex-shrink: 0"></span>Hink för kvarvarande vatten</div>

            <div style="margin-top: auto; padding-top: 24px; display: flex; flex-direction: column; gap: 8px">
              <button style="min-height: 52px; background: #3A5A40; color: #F5EFE4; border: none; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 500">Markera klar ✓</button>
              <div style="display: flex; gap: 8px">
                <button style="flex: 1; min-height: 48px; background: transparent; color: #4A3F35; border: 1.5px solid #D9CFC4; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 14px">Boka en tid</button>
                <button style="flex: 1; min-height: 48px; background: transparent; color: #4A3F35; border: 1.5px solid #D9CFC4; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 14px">Ändra plan</button>
              </div>
            </div>
          </div>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Sand-header som resten av detaljvyerna, och "Boka en tid" tillagt.</strong> Att skjuta upp med ett datum var förut ingen möjlig handling — nu är det sekundärknapp nummer ett. Primärfärgen är grön igen (terra var inverterad här), rumscrumben är en synlig länk, emoji-verktygsikonerna är utbytta mot neutrala brickor och kryssrutorna 24px i 44px-rader.</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">11 · Kalender</div>
        <div style="width: 320px; background: #F5EFE4; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5); position: relative">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px 16px; min-height: 700px; display: flex; flex-direction: column">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px">
              <span style="font-family: 'Fraunces', serif; font-size: 15px; color: #2C2416">Husplanen</span>
              <span style="width: 36px; height: 36px; border-radius: 999px; background: #3A5A40; color: #F5EFE4; font-size: 13px; display: flex; align-items: center; justify-content: center">S</span>
            </div>
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px">
              <span style="font-family: 'Fraunces', serif; font-size: 22px; color: #2C2416">September 2026</span>
              <span style="display: flex; gap: 4px"><span style="width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; color: #4A3F35; font-size: 18px">‹</span><span style="width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; color: #4A3F35; font-size: 18px">›</span></span>
            </div>

            <div style="display: flex; justify-content: space-between; margin-bottom: 16px">
              <span style="display: flex; flex-direction: column; align-items: center; gap: 6px; width: 40px"><span style="font-size: 11px; color: #7A5E4C; text-transform: uppercase">Må</span><span style="width: 40px; height: 40px; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-size: 14px; color: #4A3F35">1</span><span style="width: 6px; height: 6px"></span></span>
              <span style="display: flex; flex-direction: column; align-items: center; gap: 6px; width: 40px"><span style="font-size: 11px; color: #7A5E4C; text-transform: uppercase">Ti</span><span style="width: 40px; height: 40px; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-size: 14px; color: #4A3F35">2</span><span style="width: 6px; height: 6px; border-radius: 999px; background: #A34E26"></span></span>
              <span style="display: flex; flex-direction: column; align-items: center; gap: 6px; width: 40px"><span style="font-size: 11px; color: #7A5E4C; text-transform: uppercase">On</span><span style="width: 40px; height: 40px; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-size: 14px; color: #4A3F35">3</span><span style="width: 6px; height: 6px; border-radius: 999px; border: 1.5px solid #A34E26; box-sizing: border-box"></span></span>
              <span style="display: flex; flex-direction: column; align-items: center; gap: 6px; width: 40px"><span style="font-size: 11px; color: #7A5E4C; text-transform: uppercase">To</span><span style="width: 40px; height: 40px; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-size: 14px; color: #4A3F35">4</span><span style="width: 6px; height: 6px"></span></span>
              <span style="display: flex; flex-direction: column; align-items: center; gap: 6px; width: 40px"><span style="font-size: 11px; color: #7A5E4C; text-transform: uppercase">Fr</span><span style="width: 40px; height: 40px; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-size: 14px; color: #4A3F35">5</span><span style="width: 6px; height: 6px; border-radius: 999px; background: #A34E26"></span></span>
              <span style="display: flex; flex-direction: column; align-items: center; gap: 6px; width: 40px"><span style="font-size: 11px; color: #7A5E4C; text-transform: uppercase">Lö</span><span style="width: 40px; height: 40px; border-radius: 999px; background: #3A5A40; display: flex; align-items: center; justify-content: center; font-size: 14px; color: #F5EFE4; font-weight: 500">6</span><span style="width: 6px; height: 6px; border-radius: 999px; background: #A34E26"></span></span>
              <span style="display: flex; flex-direction: column; align-items: center; gap: 6px; width: 40px"><span style="font-size: 11px; color: #7A5E4C; text-transform: uppercase">Sö</span><span style="width: 40px; height: 40px; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-size: 14px; color: #4A3F35">7</span><span style="width: 6px; height: 6px"></span></span>
            </div>

            <div style="display: flex; gap: 16px; margin-bottom: 20px">
              <span style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: #7A5E4C"><span style="width: 6px; height: 6px; border-radius: 999px; background: #A34E26"></span>Schemalagt</span>
              <span style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: #7A5E4C"><span style="width: 6px; height: 6px; border-radius: 999px; border: 1.5px solid #A34E26; box-sizing: border-box"></span>Föreslaget</span>
            </div>

            <div style="border: 1.5px dashed #C4A98A; border-radius: 18px; padding: 16px; margin-bottom: 20px">
              <div style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #A34E26; font-weight: 500; margin-bottom: 8px">Husplanen föreslår · onsdag 3 sep</div>
              <div style="font-family: 'Fraunces', serif; font-size: 18px; color: #2C2416; margin-bottom: 6px">Dränering runt huset</div>
              <p style="font-size: 13px; line-height: 1.55; color: #4A3F35; margin: 0 0 12px"><strong style="color: #2C2416">Därför onsdag:</strong> torrt väder utlovat, och arbetet bör göras innan marken fryser. Gör snart-prioritet.</p>
              <div style="display: flex; gap: 8px">
                <button style="flex: 1; min-height: 44px; background: #3A5A40; color: #F5EFE4; border: none; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500">Boka onsdag</button>
                <button style="min-height: 44px; padding: 0 16px; background: transparent; color: #7A5E4C; border: 1.5px solid #D9CFC4; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 14px">Annan dag</button>
              </div>
            </div>

            <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 8px">Idag · lördag 6 sep</div>
            <div style="background: #FDFAF6; border: 1.5px solid #D9CFC4; border-radius: 18px; padding: 14px; margin-bottom: 16px; display: flex; align-items: center; gap: 12px">
              <span style="font-size: 12px; color: #7A5E4C; min-width: 42px">10:00</span>
              <div style="flex: 1">
                <div style="font-size: 14px; color: #2C2416; font-weight: 500; margin-bottom: 2px">Rensa stuprör</div>
                <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap"><span style="font-size: 12px; color: #7A5E4C">20 min · Liten insats · Utomhus</span></div>
              </div>
              <span style="width: 24px; height: 24px; border-radius: 999px; background: #3A5A40; color: #F5EFE4; font-size: 10px; display: flex; align-items: center; justify-content: center">S</span>
            </div>

            <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 8px">Fredag 5 sep</div>
            <div style="background: #FDFAF6; border: 1.5px solid #D9CFC4; border-radius: 18px; padding: 14px; display: flex; align-items: center; gap: 12px">
              <span style="font-size: 12px; color: #7A5E4C; min-width: 42px">Heldag</span>
              <div style="flex: 1">
                <div style="font-size: 14px; color: #2C2416; font-weight: 500; margin-bottom: 2px">Hantverkare kommer – tak</div>
                <div style="font-size: 12px; color: #7A5E4C">Stor insats · Tak</div>
              </div>
              <span style="width: 24px; height: 24px; border-radius: 999px; background: #3A5A40; color: #F5EFE4; font-size: 10px; display: flex; align-items: center; justify-content: center">S</span>
            </div>
            <div style="height: 72px; flex-shrink: 0"></div>

            <div style="margin-top: auto; padding-top: 16px; border-top: 1px solid #EDE4D3; display: flex; justify-content: space-between">
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 15.9C3 15.3 3.3 14.6 3.8 14.2 7.4 11.3 12.9 6.9 15.1 5.2 15.6 4.8 16.4 4.8 16.9 5.2 19.1 6.9 24.7 11.3 28.2 14.2 28.7 14.6 29 15.3 28.8 15.9"></path><path d="M6.6 13.6C6.4 17.6 6.5 22.4 6.8 25.6"></path><path d="M25.4 13.6C25.6 17.6 25.5 22.4 25.2 25.6"></path><path d="M16 20.8C14.5 19.5 12.6 18.3 12.7 16.5 12.8 15.2 13.8 14.4 15 14.5 15.5 14.5 16 14.9 16 14.9 16 14.9 16.5 14.4 17.1 14.5 18.3 14.5 19.3 15.3 19.3 16.6 19.3 18.4 17.5 19.5 16 20.8"></path><path d="M2.6 27.6C2.4 26 3.6 24.6 5.2 24.6 6.6 24.6 7.6 25.4 8 26.4 8.6 25.2 10 24.6 11.2 25.2"></path><path d="M20.8 25.2C22 24.6 23.4 25.2 24 26.4 24.4 25.4 25.4 24.6 26.8 24.6 28.4 24.6 29.6 26 29.4 27.6"></path><path d="M2.6 27.8C11.6 28.4 20.4 28.4 29.4 27.8"></path></svg><span style="font-size: 10px">Hem</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.4 5.4C7 5.5 6 5.8 5.8 6.4 5.2 9.2 5.4 23.4 5.9 26.4 9.6 27 16.4 26.9 19.6 26.4"></path><path d="M23.6 15.6C23.9 12 23.9 8.2 23.5 6.4 23.3 5.8 22.4 5.5 21 5.4"></path><path d="M10.8 8.2C10.2 8.2 9.8 7.6 9.9 6.4 10 5.2 10.8 4.6 12 4.6 15.4 4.4 17.4 4.5 19.4 4.6 20.6 4.7 21.2 5.4 21.2 6.6 21.2 7.8 20.8 8.3 20.2 8.3 17 8.6 14 8.6 10.8 8.2"></path><path d="M10 13.6C10.9 13.5 11.6 14.1 11.6 15 11.6 16 11 16.6 10 16.6 9.1 16.6 8.5 16 8.5 15.1 8.5 14.2 9.1 13.6 10 13.6"></path><path d="M9 15.2C9.6 15.8 10 16.4 10.3 16.8 11.2 15.4 12.2 14 13.2 13"></path><path d="M14.4 15.2C16.2 15 18.6 15.1 20.4 15.2"></path><path d="M10 19.6C10.9 19.5 11.6 20.1 11.6 21 11.6 22 11 22.6 10 22.6 9.1 22.6 8.5 22 8.5 21.1 8.5 20.2 9.1 19.6 10 19.6"></path><path d="M14.4 21.2C15.8 21 17.4 21.1 18.8 21.2"></path><path d="M18.8 27.2C19.2 25.8 19.6 24.4 20 23.6 22.4 21 25.4 18 27.2 16.2 28 16.4 29.2 17.6 29.4 18.4 27.6 20.4 24.6 23.4 22 26 21.2 26.4 19.8 26.9 18.8 27.2"></path><path d="M25.4 17.6C26.2 18.2 27.2 19.2 27.8 20"></path></svg><span style="font-size: 10px">Plan</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.4 3.6C6.2 12 6.6 20 6.4 28.4" stroke-dasharray="0.1 3.2"></path><path d="M6.4 6.4C7.5 6.4 8.2 7.1 8.2 8.1 8.2 9.1 7.5 9.8 6.4 9.8 5.4 9.8 4.7 9.1 4.7 8.1 4.7 7.1 5.4 6.4 6.4 6.4"></path><path d="M6.4 14.3C7.5 14.3 8.2 15 8.2 16 8.2 17 7.5 17.7 6.4 17.7 5.4 17.7 4.7 17 4.7 16 4.7 15 5.4 14.3 6.4 14.3"></path><path d="M6.4 22.2C7.5 22.2 8.2 22.9 8.2 23.9 8.2 24.9 7.5 25.6 6.4 25.6 5.4 25.6 4.7 24.9 4.7 23.9 4.7 22.9 5.4 22.2 6.4 22.2"></path><path d="M13 5.6C17 5.4 22.4 5.5 26 5.7 26.4 6.6 26.5 9.4 26.1 10.4 22.6 10.7 17 10.8 13 10.6 11.8 9.8 10.8 8.9 10 8.1 10.8 7.3 11.8 6.4 13 5.6"></path><path d="M13 13.5C16.4 13.3 21 13.4 24 13.6 24.4 14.5 24.5 17.3 24.1 18.3 21.1 18.6 16.4 18.7 13 18.5 11.8 17.7 10.8 16.8 10 16 10.8 15.2 11.8 14.3 13 13.5"></path><path d="M13 21.4C15.8 21.2 19.6 21.3 22 21.5 22.4 22.4 22.5 25.2 22.1 26.2 19.7 26.5 15.8 26.6 13 26.4 11.8 25.6 10.8 24.7 10 23.9 10.8 23.1 11.8 22.2 13 21.4"></path></svg><span style="font-size: 10px">Tidslinje</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #3A5A40; font-weight: 500"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9.4C6 8.4 6 5.6 7 4.4 7.6 3.7 8.8 3.7 9.4 4.4 10.4 5.6 10.4 8.4 9.4 9.4"></path><path d="M13.4 9.4C12.4 8.4 12.4 5.6 13.4 4.4 14 3.7 15.2 3.7 15.8 4.4 16.8 5.6 16.8 8.4 15.8 9.4"></path><path d="M19.8 9.4C18.8 8.4 18.8 5.6 19.8 4.4 20.4 3.7 21.6 3.7 22.2 4.4 23.2 5.6 23.2 8.4 22.2 9.4"></path><path d="M25.2 9.4C24.2 8.4 24.2 5.6 25.2 4.4 25.8 3.7 27 3.7 27.6 4.4 28.6 5.6 28.6 8.4 27.6 9.4"></path><path d="M4.4 9.2C4.2 12.6 4.3 24 4.7 27.4 10.4 28 21.6 28 27.3 27.4 27.7 24 27.8 12.6 27.6 9.2 20 8.6 12 8.6 4.4 9.2"></path><path d="M4.6 13.6C11 13.2 21 13.3 27.4 13.6"></path><rect x="8" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="8" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="21.4" width="2.6" height="2.6" rx="0.7"></rect></svg><span style="font-size: 10px">Kalender</span></span>
            </div>
          </div>
          <span style="position: absolute; bottom: 80px; right: 16px; width: 56px; height: 56px; border-radius: 999px; background: #A34E26; color: #FDFAF6; display: flex; align-items: center; justify-content: center; font-size: 26px; box-shadow: 0 8px 20px rgba(163,78,38,.4)">＋</span>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Bottennavigering på plats</strong> — skärmen var en återvändsgränd. Förslaget använder samma streckade komponent med "Därför"-rad och två val (boka föreslagen dag / välj annan), dagsprickarna är 6px fylld kontra 6px ring i terra-deep istället för det osynliga 1px-hacket, dagsknapparna 40px och månadspilarna 44px. Metaraden följer <em>tid · insats · rum</em>.</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">12 · Tilldela</div>
        <div style="width: 320px; height: 700px; background: #F5EFE4; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5); position: relative">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px; opacity: .45">
            <div style="display: flex; gap: 8px; margin-bottom: 10px"><span style="background: #EDE4D3; color: #4A3F35; font-size: 11px; padding: 5px 10px; border-radius: 999px">Kan vänta</span></div>
            <h3 style="font-family: 'Fraunces', serif; font-size: 24px; font-weight: 400; color: #2C2416; margin: 0">Byta ut diskmaskin</h3>
          </div>
          <div style="position: absolute; inset: 0; background: rgba(28,24,16,.45)"></div>
          <div style="position: absolute; left: 0; right: 0; bottom: 0; background: #F5EFE4; border-radius: 18px 18px 0 0; padding: 12px 20px 24px">
            <span style="display: block; width: 36px; height: 4px; border-radius: 2px; background: #C4A98A; margin: 0 auto 18px"></span>
            <div style="font-family: 'Fraunces', serif; font-size: 20px; color: #2C2416; margin-bottom: 4px">Vem hjälps åt?</div>
            <p style="font-size: 13px; color: #7A5E4C; margin: 0 0 16px">Byta ut diskmaskin · Kök · välj en eller flera</p>

            <label style="display: flex; align-items: center; gap: 12px; min-height: 56px; border-bottom: 1px solid #EDE4D3">
              <span style="width: 36px; height: 36px; border-radius: 999px; background: #3A5A40; color: #F5EFE4; font-size: 13px; font-weight: 500; display: flex; align-items: center; justify-content: center; flex-shrink: 0">S</span>
              <span style="flex: 1"><span style="display: block; font-size: 14px; color: #2C2416; font-weight: 500">Sara (du)</span><span style="display: block; font-size: 12px; color: #7A5E4C">Kan planera · 2 pågående</span></span>
              <span style="width: 24px; height: 24px; border-radius: 8px; background: #3A5A40; border: 1.5px solid #3A5A40; color: #F5EFE4; font-size: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0">✓</span>
            </label>

            <label style="display: flex; align-items: center; gap: 12px; min-height: 56px; border-bottom: 1px solid #EDE4D3">
              <span style="width: 36px; height: 36px; border-radius: 999px; background: #A34E26; color: #FDFAF6; font-size: 13px; font-weight: 500; display: flex; align-items: center; justify-content: center; flex-shrink: 0">K</span>
              <span style="flex: 1"><span style="display: block; font-size: 14px; color: #2C2416; font-weight: 500">Karl</span><span style="display: block; font-size: 12px; color: #7A5E4C">Medlem · 1 pågående</span></span>
              <span style="width: 24px; height: 24px; border-radius: 8px; background: #3A5A40; border: 1.5px solid #3A5A40; color: #F5EFE4; font-size: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0">✓</span>
            </label>

            <div style="display: flex; align-items: center; gap: 12px; min-height: 56px; border-bottom: 1px solid #EDE4D3">
              <span style="width: 36px; height: 36px; border-radius: 999px; border: 1.5px dashed #C4A98A; color: #7A5E4C; font-size: 14px; display: flex; align-items: center; justify-content: center; flex-shrink: 0">?</span>
              <span style="flex: 1"><span style="display: block; font-size: 14px; color: #4A3F35">mormor@exempel.se</span><span style="display: block; font-size: 12px; color: #7A5E4C">Har inte svarat på inbjudan än</span></span>
              <span style="font-size: 12px; color: #7A5E4C">Väntar</span>
            </div>

            <div style="background: #EDE4D3; border-radius: 14px; padding: 12px 14px; margin-top: 16px; font-size: 12.5px; line-height: 1.5; color: #4A3F35">Karl får en notis och kan markera den klar. Han kan inte ändra prioritet eller rum.</div>

            <button style="width: 100%; min-height: 52px; background: #3A5A40; color: #F5EFE4; border: none; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 500; margin-top: 16px">Tilldela två personer</button>
            <button style="width: 100%; min-height: 44px; background: transparent; border: none; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #7A5E4C; margin-top: 4px">Ingen tilldelad ännu</button>
          </div>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Kontrolltyperna är inte längre blandade.</strong> "Ingen tilldelad / rensa" var en kryssruta som betedde sig som knapp — nu en textknapp under listan. Den inbjudna men osvarade medlemmen syns med status istället för att saknas, och rutan längst ner berättar vad tilldelningen faktiskt innebär enligt rollmodellen — det är där behörigheten blir begriplig, i handlingen snarare än i inställningarna.</p>
      </div>

    </div>
  </section>

  <section style="display: flex; flex-direction: column; gap: 20px">
    <h2 style="font-family: 'Fraunces', serif; font-weight: 400; font-size: 24px; color: #F5EFE4; margin: 0; border-top: 1px solid #3A3226; padding-top: 20px">De tre som saknades</h2>
    <p style="font-size: 14.5px; line-height: 1.6; color: #C4A98A; margin: 0; max-width: 56em">Fast husprofil i all exempeldata från och med nu: <strong style="color: #F5EFE4">Björkstigen 14, Uppsala · villa från 1974 · 132 m²</strong> · Sara och Karl · rummen Hall, Vardagsrum, Kök, Badrum, Sovrum, Tvättstuga, plus huskroppen Tak, Fasad, Dränering, Trädgård. Använd samma siffror i koden så att skärmarna går att jämföra.</p>

    <div style="display: flex; flex-wrap: wrap; gap: 32px; align-items: flex-start">

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">13 · Rum-fliken</div>
        <div style="width: 320px; background: #F5EFE4; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5)">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px 16px; min-height: 664px; display: flex; flex-direction: column">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px">
              <span style="font-family: 'Fraunces', serif; font-size: 14px; color: #4A3F35">Husplanen</span>
              <span style="font-size: 13px; color: #A34E26; font-weight: 500; padding: 12px 0">+ Lägg till rum</span>
            </div>
            <div style="display: flex; gap: 24px; border-bottom: 1px solid #D9CFC4; margin-bottom: 20px">
              <span style="font-size: 15px; color: #7A5E4C; padding-bottom: 10px">Åtgärder</span>
              <span style="font-size: 15px; color: #2C2416; font-weight: 500; padding-bottom: 10px; border-bottom: 2px solid #A34E26">Rum</span>
            </div>

            <div style="background: #FDFAF6; border: 1px solid #DDD2C2; border-radius: 18px; padding: 16px; margin-bottom: 20px">
              <div style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #A34E26; font-weight: 500; margin-bottom: 6px">Ert hus</div>
              <div style="font-family: 'Fraunces', serif; font-size: 20px; color: #2C2416; margin-bottom: 4px">Björkstigen 14</div>
              <div style="font-size: 12.5px; color: #7A5E4C; margin-bottom: 12px">Villa från 1974 · 132 m² · Uppsala</div>
              <div style="display: flex; align-items: center; gap: 10px; padding-top: 12px; border-top: 1px solid #EDE4D3">
                <div style="display: flex">
                  <span style="width: 26px; height: 26px; border-radius: 999px; background: #3A5A40; color: #F5EFE4; font-size: 11px; font-weight: 500; display: flex; align-items: center; justify-content: center">S</span>
                  <span style="width: 26px; height: 26px; border-radius: 999px; background: #A34E26; color: #FDFAF6; font-size: 11px; font-weight: 500; display: flex; align-items: center; justify-content: center; margin-left: -8px; border: 2px solid #FDFAF6">K</span>
                </div>
                <span style="font-size: 12.5px; color: #4A3F35">Sara och Karl</span>
              </div>
            </div>

            <div style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 8px">Inne</div>
            <div style="display: flex; flex-direction: column; margin-bottom: 20px">
              <div style="background: #FDFAF6; border: 1px solid #EDE4D3; border-radius: 10px; min-height: 56px; padding: 0 14px; display: flex; align-items: center; gap: 12px; margin-bottom: 4px">
                <div style="flex: 1"><div style="font-size: 14px; color: #2C2416; font-weight: 500">Kök</div><div style="font-size: 12px; color: #7A5E4C">Senast: diskmaskin, i mars</div></div>
                <span style="font-size: 12px; color: #4A3F35; background: #EDE4D3; border-radius: 999px; padding: 4px 10px">2 åtgärder</span>
              </div>
              <div style="background: #FDFAF6; border: 1px solid #EDE4D3; border-radius: 10px; min-height: 56px; padding: 0 14px; display: flex; align-items: center; gap: 12px; margin-bottom: 4px">
                <div style="flex: 1"><div style="font-size: 14px; color: #2C2416; font-weight: 500">Badrum</div><div style="font-size: 12px; color: #7A5E4C">Renoverat 2018</div></div>
                <span style="font-size: 12px; color: #4A3F35; background: #EDE4D3; border-radius: 999px; padding: 4px 10px">1 åtgärd</span>
              </div>
              <div style="background: #FDFAF6; border: 1px solid #EDE4D3; border-radius: 10px; min-height: 56px; padding: 0 14px; display: flex; align-items: center; gap: 12px; margin-bottom: 4px">
                <div style="flex: 1"><div style="font-size: 14px; color: #2C2416; font-weight: 500">Tvättstuga</div><div style="font-size: 12px; color: #7A5E4C">Golvbrunn kontrollerad i fjol</div></div>
                <span style="font-size: 12px; color: #4A3F35; background: #EDE4D3; border-radius: 999px; padding: 4px 10px">1 åtgärd</span>
              </div>
              <div style="background: #FDFAF6; border: 1px solid #EDE4D3; border-radius: 10px; min-height: 56px; padding: 0 14px; display: flex; align-items: center; gap: 12px; margin-bottom: 4px">
                <div style="flex: 1"><div style="font-size: 14px; color: #2C2416; font-weight: 500">Vardagsrum</div><div style="font-size: 12px; color: #7A5E4C">Inget planerat</div></div>
                <span style="font-size: 12px; color: #7A5E4C">—</span>
              </div>
              <div style="background: #FDFAF6; border: 1px solid #EDE4D3; border-radius: 10px; min-height: 56px; padding: 0 14px; display: flex; align-items: center; gap: 12px">
                <div style="flex: 1"><div style="font-size: 14px; color: #2C2416; font-weight: 500">Sovrum · Hall</div><div style="font-size: 12px; color: #7A5E4C">Inget planerat</div></div>
                <span style="font-size: 12px; color: #7A5E4C">—</span>
              </div>
            </div>

            <div style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 8px">Huskroppen</div>
            <div style="display: flex; flex-direction: column">
              <div style="background: #FDFAF6; border: 1px solid #EDE4D3; border-radius: 10px; min-height: 56px; padding: 0 14px; display: flex; align-items: center; gap: 12px; margin-bottom: 4px">
                <div style="flex: 1"><div style="font-size: 14px; color: #2C2416; font-weight: 500">Tak</div><div style="font-size: 12px; color: #8A6410">Besiktning ligger före hösten</div></div>
                <span style="font-size: 12px; color: #4A3F35; background: #EDE4D3; border-radius: 999px; padding: 4px 10px">1 åtgärd</span>
              </div>
              <div style="background: #FDFAF6; border: 1px solid #EDE4D3; border-radius: 10px; min-height: 56px; padding: 0 14px; display: flex; align-items: center; gap: 12px; margin-bottom: 4px">
                <div style="flex: 1"><div style="font-size: 14px; color: #2C2416; font-weight: 500">Trädgård</div><div style="font-size: 12px; color: #7A5E4C">Hängrännan väntar på Karl</div></div>
                <span style="font-size: 12px; color: #4A3F35; background: #EDE4D3; border-radius: 999px; padding: 4px 10px">2 åtgärder</span>
              </div>
              <div style="background: #FDFAF6; border: 1px solid #EDE4D3; border-radius: 10px; min-height: 56px; padding: 0 14px; display: flex; align-items: center; gap: 12px">
                <div style="flex: 1"><div style="font-size: 14px; color: #2C2416; font-weight: 500">Dränering · Fasad</div><div style="font-size: 12px; color: #3A5A40">Dräneringen klar i maj</div></div>
                <span style="font-size: 12px; color: #7A5E4C">—</span>
              </div>
            </div>

            <div style="margin-top: auto; padding-top: 16px; border-top: 1px solid #EDE4D3; display: flex; justify-content: space-between">
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 15.9C3 15.3 3.3 14.6 3.8 14.2 7.4 11.3 12.9 6.9 15.1 5.2 15.6 4.8 16.4 4.8 16.9 5.2 19.1 6.9 24.7 11.3 28.2 14.2 28.7 14.6 29 15.3 28.8 15.9"></path><path d="M6.6 13.6C6.4 17.6 6.5 22.4 6.8 25.6"></path><path d="M25.4 13.6C25.6 17.6 25.5 22.4 25.2 25.6"></path><path d="M16 20.8C14.5 19.5 12.6 18.3 12.7 16.5 12.8 15.2 13.8 14.4 15 14.5 15.5 14.5 16 14.9 16 14.9 16 14.9 16.5 14.4 17.1 14.5 18.3 14.5 19.3 15.3 19.3 16.6 19.3 18.4 17.5 19.5 16 20.8"></path><path d="M2.6 27.6C2.4 26 3.6 24.6 5.2 24.6 6.6 24.6 7.6 25.4 8 26.4 8.6 25.2 10 24.6 11.2 25.2"></path><path d="M20.8 25.2C22 24.6 23.4 25.2 24 26.4 24.4 25.4 25.4 24.6 26.8 24.6 28.4 24.6 29.6 26 29.4 27.6"></path><path d="M2.6 27.8C11.6 28.4 20.4 28.4 29.4 27.8"></path></svg><span style="font-size: 10px">Hem</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #3A5A40; font-weight: 500"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.4 5.4C7 5.5 6 5.8 5.8 6.4 5.2 9.2 5.4 23.4 5.9 26.4 9.6 27 16.4 26.9 19.6 26.4"></path><path d="M23.6 15.6C23.9 12 23.9 8.2 23.5 6.4 23.3 5.8 22.4 5.5 21 5.4"></path><path d="M10.8 8.2C10.2 8.2 9.8 7.6 9.9 6.4 10 5.2 10.8 4.6 12 4.6 15.4 4.4 17.4 4.5 19.4 4.6 20.6 4.7 21.2 5.4 21.2 6.6 21.2 7.8 20.8 8.3 20.2 8.3 17 8.6 14 8.6 10.8 8.2"></path><path d="M10 13.6C10.9 13.5 11.6 14.1 11.6 15 11.6 16 11 16.6 10 16.6 9.1 16.6 8.5 16 8.5 15.1 8.5 14.2 9.1 13.6 10 13.6"></path><path d="M9 15.2C9.6 15.8 10 16.4 10.3 16.8 11.2 15.4 12.2 14 13.2 13"></path><path d="M14.4 15.2C16.2 15 18.6 15.1 20.4 15.2"></path><path d="M10 19.6C10.9 19.5 11.6 20.1 11.6 21 11.6 22 11 22.6 10 22.6 9.1 22.6 8.5 22 8.5 21.1 8.5 20.2 9.1 19.6 10 19.6"></path><path d="M14.4 21.2C15.8 21 17.4 21.1 18.8 21.2"></path><path d="M18.8 27.2C19.2 25.8 19.6 24.4 20 23.6 22.4 21 25.4 18 27.2 16.2 28 16.4 29.2 17.6 29.4 18.4 27.6 20.4 24.6 23.4 22 26 21.2 26.4 19.8 26.9 18.8 27.2"></path><path d="M25.4 17.6C26.2 18.2 27.2 19.2 27.8 20"></path></svg><span style="font-size: 10px">Plan</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.4 3.6C6.2 12 6.6 20 6.4 28.4" stroke-dasharray="0.1 3.2"></path><path d="M6.4 6.4C7.5 6.4 8.2 7.1 8.2 8.1 8.2 9.1 7.5 9.8 6.4 9.8 5.4 9.8 4.7 9.1 4.7 8.1 4.7 7.1 5.4 6.4 6.4 6.4"></path><path d="M6.4 14.3C7.5 14.3 8.2 15 8.2 16 8.2 17 7.5 17.7 6.4 17.7 5.4 17.7 4.7 17 4.7 16 4.7 15 5.4 14.3 6.4 14.3"></path><path d="M6.4 22.2C7.5 22.2 8.2 22.9 8.2 23.9 8.2 24.9 7.5 25.6 6.4 25.6 5.4 25.6 4.7 24.9 4.7 23.9 4.7 22.9 5.4 22.2 6.4 22.2"></path><path d="M13 5.6C17 5.4 22.4 5.5 26 5.7 26.4 6.6 26.5 9.4 26.1 10.4 22.6 10.7 17 10.8 13 10.6 11.8 9.8 10.8 8.9 10 8.1 10.8 7.3 11.8 6.4 13 5.6"></path><path d="M13 13.5C16.4 13.3 21 13.4 24 13.6 24.4 14.5 24.5 17.3 24.1 18.3 21.1 18.6 16.4 18.7 13 18.5 11.8 17.7 10.8 16.8 10 16 10.8 15.2 11.8 14.3 13 13.5"></path><path d="M13 21.4C15.8 21.2 19.6 21.3 22 21.5 22.4 22.4 22.5 25.2 22.1 26.2 19.7 26.5 15.8 26.6 13 26.4 11.8 25.6 10.8 24.7 10 23.9 10.8 23.1 11.8 22.2 13 21.4"></path></svg><span style="font-size: 10px">Tidslinje</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9.4C6 8.4 6 5.6 7 4.4 7.6 3.7 8.8 3.7 9.4 4.4 10.4 5.6 10.4 8.4 9.4 9.4"></path><path d="M13.4 9.4C12.4 8.4 12.4 5.6 13.4 4.4 14 3.7 15.2 3.7 15.8 4.4 16.8 5.6 16.8 8.4 15.8 9.4"></path><path d="M19.8 9.4C18.8 8.4 18.8 5.6 19.8 4.4 20.4 3.7 21.6 3.7 22.2 4.4 23.2 5.6 23.2 8.4 22.2 9.4"></path><path d="M25.2 9.4C24.2 8.4 24.2 5.6 25.2 4.4 25.8 3.7 27 3.7 27.6 4.4 28.6 5.6 28.6 8.4 27.6 9.4"></path><path d="M4.4 9.2C4.2 12.6 4.3 24 4.7 27.4 10.4 28 21.6 28 27.3 27.4 27.7 24 27.8 12.6 27.6 9.2 20 8.6 12 8.6 4.4 9.2"></path><path d="M4.6 13.6C11 13.2 21 13.3 27.4 13.6"></path><rect x="8" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="8" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="21.4" width="2.6" height="2.6" rx="0.7"></rect></svg><span style="font-size: 10px">Kalender</span></span>
            </div>
          </div>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Rum är rader, inte kort.</strong> Rummet talar inte — du letar bara upp det, alltså Fack. Husprofilen ligger högst upp som Papper eftersom det är appens sammanfattning av vad ni äger, och den gör fliken till mer än en meny. Sekundärraden bär alltid <em>senast gjort</em> eller <em>vem det väntar på</em>, aldrig ett tomt "0 åtgärder" — och två stillsamma rum får dela en rad i stället för att fylla listan med nollor.</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">14 · Rumsdetalj · Fakta</div>
        <div style="width: 320px; background: #F5EFE4; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5)">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px 16px; min-height: 664px; display: flex; flex-direction: column">
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 18px">
              <span style="width: 44px; height: 44px; margin-left: -10px; display: flex; align-items: center; justify-content: center; color: #4A3F35; font-size: 18px">←</span>
              <span style="font-family: 'Fraunces', serif; font-size: 22px; color: #2C2416">Badrum</span>
            </div>

            <div style="display: flex; gap: 20px; border-bottom: 1px solid #D9CFC4; margin-bottom: 20px">
              <span style="font-size: 14px; color: #7A5E4C; padding-bottom: 10px">Åtgärder <span style="font-size: 11px">1</span></span>
              <span style="font-size: 14px; color: #7A5E4C; padding-bottom: 10px">Historik</span>
              <span style="font-size: 14px; color: #2C2416; font-weight: 500; padding-bottom: 10px; border-bottom: 2px solid #A34E26">Fakta</span>
            </div>

            <div style="display: flex; flex-direction: column; margin-bottom: 20px">
              <div style="background: #FDFAF6; border: 1px solid #EDE4D3; border-radius: 10px; min-height: 56px; padding: 10px 14px; display: flex; align-items: center; gap: 12px; margin-bottom: 4px">
                <div style="flex: 1"><div style="font-size: 12px; color: #7A5E4C">Renoverat</div><div style="font-size: 14px; color: #2C2416; font-weight: 500">Våren 2018 · Uppsala Kakel &amp; Bad</div></div>
              </div>
              <div style="background: #FDFAF6; border: 1px solid #EDE4D3; border-radius: 10px; min-height: 56px; padding: 10px 14px; display: flex; align-items: center; gap: 12px; margin-bottom: 4px">
                <div style="flex: 1"><div style="font-size: 12px; color: #7A5E4C">Blandare</div><div style="font-size: 14px; color: #2C2416; font-weight: 500">Grohe Eurosmart</div></div>
                <span style="font-size: 11.5px; color: #3A5A40; border: 1.5px solid #3A5A40; border-radius: 999px; padding: 4px 10px">Garanti till 2027</span>
              </div>
              <div style="background: #FDFAF6; border: 1px solid #EDE4D3; border-radius: 10px; min-height: 56px; padding: 10px 14px; display: flex; align-items: center; gap: 12px; margin-bottom: 4px">
                <div style="flex: 1"><div style="font-size: 12px; color: #7A5E4C">Golvvärme</div><div style="font-size: 14px; color: #2C2416; font-weight: 500">Ja, el · termostat i hallen</div></div>
              </div>
              <div style="background: #FDFAF6; border: 1px solid #EDE4D3; border-radius: 10px; min-height: 56px; padding: 10px 14px; display: flex; align-items: center; gap: 12px; margin-bottom: 4px">
                <div style="flex: 1"><div style="font-size: 12px; color: #7A5E4C">Golvbrunn</div><div style="font-size: 14px; color: #8A6410; font-weight: 500">Kontrollerad senast 2019</div></div>
              </div>
              <div style="background: #FDFAF6; border: 1.5px dashed #C4A98A; border-radius: 10px; min-height: 56px; padding: 10px 14px; display: flex; align-items: center; gap: 12px">
                <div style="flex: 1"><div style="font-size: 12px; color: #7A5E4C">Ventilation</div><div style="font-size: 14px; color: #7A5E4C">Vet ni? Frånluft eller fönstervädring</div></div>
                <span style="font-size: 12px; color: #A34E26; font-weight: 500">Fyll i</span>
              </div>
            </div>

            <div style="background: #2C2416; border-radius: 18px; padding: 16px; margin-bottom: 16px">
              <div style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #C4673A; font-weight: 500; margin-bottom: 8px">Husplanen noterar</div>
              <p style="font-size: 13px; line-height: 1.55; color: #E4D8C4; margin: 0 0 12px">Golvbrunnen är den enda uppgiften som är äldre än fem år. I ett hus från 1974 med renoverat badrum är den värd en titt innan nästa vinter.</p>
              <button style="min-height: 44px; padding: 0 16px; background: transparent; color: #E4D8C4; border: 1.5px solid #7A6A57; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 13.5px">Lägg till som åtgärd</button>
            </div>

            <div style="margin-top: auto; padding-top: 8px">
              <span style="display: flex; align-items: center; justify-content: center; min-height: 44px; font-size: 13px; color: #A34E26; font-weight: 500">Rätta en uppgift</span>
            </div>
          </div>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Fakta är rummets minne — och där appen får sitt underlag.</strong> Varje rad är antingen ett känt värde eller en öppen fråga med streckad ram; det är samma grammatik som i Plan, så du kan bygga listan av en enda radkomponent. Garantier visas som ram plus ord, inte som grön prick. Rutan nederst är enda stället där appen argumenterar, och den bygger på faktan ovanför — inte på en gissning.</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">15 · Tidslinjen</div>
        <div style="width: 320px; background: #F5EFE4; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5)">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px 16px; min-height: 664px; display: flex; flex-direction: column">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px">
              <span style="font-family: 'Fraunces', serif; font-size: 15px; color: #2C2416">Husplanen</span>
              <span style="width: 36px; height: 36px; border-radius: 999px; background: #3A5A40; color: #F5EFE4; font-size: 13px; display: flex; align-items: center; justify-content: center">S</span>
            </div>
            <h3 style="font-family: 'Fraunces', serif; font-size: 25px; font-weight: 400; color: #2C2416; margin: 0 0 16px; line-height: 1.25">Vad ni har gjort<br>med huset.</h3>

            <div style="background: #FDFAF6; border: 1px solid #DDD2C2; border-radius: 18px; padding: 16px; margin-bottom: 20px">
              <div style="display: flex; gap: 20px; margin-bottom: 14px">
                <div>
                  <div style="font-family: 'Fraunces', serif; font-size: 24px; color: #2C2416">31 800 kr</div>
                  <div style="font-size: 12px; color: #7A5E4C">Lagt på huset i år</div>
                </div>
                <div>
                  <div style="font-family: 'Fraunces', serif; font-size: 24px; color: #2C2416">3</div>
                  <div style="font-size: 12px; color: #7A5E4C">garantier löper</div>
                </div>
              </div>
              <button style="width: 100%; min-height: 44px; background: transparent; color: #4A3F35; border: 1.5px solid #C4A98A; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 13.5px">Spara som PDF till mäklaren</button>
            </div>

            <div style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 10px">2026</div>

            <div style="display: flex; gap: 12px; margin-bottom: 4px">
              <div style="display: flex; flex-direction: column; align-items: center; padding-top: 6px">
                <span style="width: 10px; height: 10px; border-radius: 999px; background: #3A5A40; flex-shrink: 0"></span>
                <span style="width: 1px; flex: 1; background: #D9CFC4; margin-top: 4px"></span>
              </div>
              <div style="flex: 1; background: #FDFAF6; border: 1px solid #DDD2C2; border-radius: 18px; padding: 14px; margin-bottom: 12px">
                <div style="font-size: 11px; color: #7A5E4C; margin-bottom: 4px">12 maj · Dränering</div>
                <div style="font-family: 'Fraunces', serif; font-size: 17px; color: #2C2416; margin-bottom: 8px">Dränering västra sidan</div>
                <div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 10px">
                  <span style="font-size: 18px; color: #2C2416; font-weight: 500">28 400 kr</span>
                  <span style="font-size: 12px; color: #7A5E4C">Uppsala Mark &amp; Grund</span>
                </div>
                <div style="display: flex; flex-wrap: wrap; gap: 6px">
                  <span style="font-size: 11.5px; color: #3A5A40; border: 1.5px solid #3A5A40; border-radius: 999px; padding: 4px 10px">Garanti till 2036</span>
                  <span style="font-size: 11.5px; color: #4A3F35; background: #EDE4D3; border-radius: 999px; padding: 4px 10px">Kvitto · 2 foton</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px; margin-top: 12px; padding-top: 10px; border-top: 1px solid #EDE4D3">
                  <span style="width: 22px; height: 22px; border-radius: 999px; background: #A34E26; color: #FDFAF6; font-size: 10px; font-weight: 500; display: flex; align-items: center; justify-content: center">K</span>
                  <span style="font-size: 12px; color: #7A5E4C">Karl höll i den</span>
                </div>
              </div>
            </div>

            <div style="display: flex; gap: 12px; margin-bottom: 4px">
              <div style="display: flex; flex-direction: column; align-items: center; padding-top: 6px">
                <span style="width: 10px; height: 10px; border-radius: 999px; border: 1.5px solid #C4A98A; background: #F5EFE4; flex-shrink: 0"></span>
                <span style="width: 1px; flex: 1; background: #D9CFC4; margin-top: 4px"></span>
              </div>
              <div style="flex: 1; background: #FDFAF6; border: 1px solid #EDE4D3; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px">
                <div style="font-size: 11px; color: #7A5E4C; margin-bottom: 2px">4 april · Huskroppen</div>
                <div style="font-size: 14px; color: #2C2416; font-weight: 500">Vattenmätaren byttes av kommunen</div>
                <div style="font-size: 12px; color: #7A5E4C; margin-top: 4px">Ingen kostnad · noterat av Sara</div>
              </div>
            </div>

            <div style="display: flex; gap: 12px">
              <div style="display: flex; flex-direction: column; align-items: center; padding-top: 6px">
                <span style="width: 10px; height: 10px; border-radius: 999px; background: #3A5A40; flex-shrink: 0"></span>
              </div>
              <div style="flex: 1; background: #FDFAF6; border: 1px solid #DDD2C2; border-radius: 18px; padding: 14px">
                <div style="font-size: 11px; color: #7A5E4C; margin-bottom: 4px">18 mars · Kök</div>
                <div style="font-family: 'Fraunces', serif; font-size: 17px; color: #2C2416; margin-bottom: 8px">Ny diskmaskin</div>
                <div style="display: flex; align-items: baseline; gap: 8px">
                  <span style="font-size: 18px; color: #2C2416; font-weight: 500">3 400 kr</span>
                  <span style="font-size: 12px; color: #7A5E4C">Elgiganten</span>
                </div>
              </div>
            </div>

            <div style="margin-top: auto; padding-top: 16px; border-top: 1px solid #EDE4D3; display: flex; justify-content: space-between">
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 15.9C3 15.3 3.3 14.6 3.8 14.2 7.4 11.3 12.9 6.9 15.1 5.2 15.6 4.8 16.4 4.8 16.9 5.2 19.1 6.9 24.7 11.3 28.2 14.2 28.7 14.6 29 15.3 28.8 15.9"></path><path d="M6.6 13.6C6.4 17.6 6.5 22.4 6.8 25.6"></path><path d="M25.4 13.6C25.6 17.6 25.5 22.4 25.2 25.6"></path><path d="M16 20.8C14.5 19.5 12.6 18.3 12.7 16.5 12.8 15.2 13.8 14.4 15 14.5 15.5 14.5 16 14.9 16 14.9 16 14.9 16.5 14.4 17.1 14.5 18.3 14.5 19.3 15.3 19.3 16.6 19.3 18.4 17.5 19.5 16 20.8"></path><path d="M2.6 27.6C2.4 26 3.6 24.6 5.2 24.6 6.6 24.6 7.6 25.4 8 26.4 8.6 25.2 10 24.6 11.2 25.2"></path><path d="M20.8 25.2C22 24.6 23.4 25.2 24 26.4 24.4 25.4 25.4 24.6 26.8 24.6 28.4 24.6 29.6 26 29.4 27.6"></path><path d="M2.6 27.8C11.6 28.4 20.4 28.4 29.4 27.8"></path></svg><span style="font-size: 10px">Hem</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.4 5.4C7 5.5 6 5.8 5.8 6.4 5.2 9.2 5.4 23.4 5.9 26.4 9.6 27 16.4 26.9 19.6 26.4"></path><path d="M23.6 15.6C23.9 12 23.9 8.2 23.5 6.4 23.3 5.8 22.4 5.5 21 5.4"></path><path d="M10.8 8.2C10.2 8.2 9.8 7.6 9.9 6.4 10 5.2 10.8 4.6 12 4.6 15.4 4.4 17.4 4.5 19.4 4.6 20.6 4.7 21.2 5.4 21.2 6.6 21.2 7.8 20.8 8.3 20.2 8.3 17 8.6 14 8.6 10.8 8.2"></path><path d="M10 13.6C10.9 13.5 11.6 14.1 11.6 15 11.6 16 11 16.6 10 16.6 9.1 16.6 8.5 16 8.5 15.1 8.5 14.2 9.1 13.6 10 13.6"></path><path d="M9 15.2C9.6 15.8 10 16.4 10.3 16.8 11.2 15.4 12.2 14 13.2 13"></path><path d="M14.4 15.2C16.2 15 18.6 15.1 20.4 15.2"></path><path d="M10 19.6C10.9 19.5 11.6 20.1 11.6 21 11.6 22 11 22.6 10 22.6 9.1 22.6 8.5 22 8.5 21.1 8.5 20.2 9.1 19.6 10 19.6"></path><path d="M14.4 21.2C15.8 21 17.4 21.1 18.8 21.2"></path><path d="M18.8 27.2C19.2 25.8 19.6 24.4 20 23.6 22.4 21 25.4 18 27.2 16.2 28 16.4 29.2 17.6 29.4 18.4 27.6 20.4 24.6 23.4 22 26 21.2 26.4 19.8 26.9 18.8 27.2"></path><path d="M25.4 17.6C26.2 18.2 27.2 19.2 27.8 20"></path></svg><span style="font-size: 10px">Plan</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #3A5A40; font-weight: 500"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.4 3.6C6.2 12 6.6 20 6.4 28.4" stroke-dasharray="0.1 3.2"></path><path d="M6.4 6.4C7.5 6.4 8.2 7.1 8.2 8.1 8.2 9.1 7.5 9.8 6.4 9.8 5.4 9.8 4.7 9.1 4.7 8.1 4.7 7.1 5.4 6.4 6.4 6.4"></path><path d="M6.4 14.3C7.5 14.3 8.2 15 8.2 16 8.2 17 7.5 17.7 6.4 17.7 5.4 17.7 4.7 17 4.7 16 4.7 15 5.4 14.3 6.4 14.3"></path><path d="M6.4 22.2C7.5 22.2 8.2 22.9 8.2 23.9 8.2 24.9 7.5 25.6 6.4 25.6 5.4 25.6 4.7 24.9 4.7 23.9 4.7 22.9 5.4 22.2 6.4 22.2"></path><path d="M13 5.6C17 5.4 22.4 5.5 26 5.7 26.4 6.6 26.5 9.4 26.1 10.4 22.6 10.7 17 10.8 13 10.6 11.8 9.8 10.8 8.9 10 8.1 10.8 7.3 11.8 6.4 13 5.6"></path><path d="M13 13.5C16.4 13.3 21 13.4 24 13.6 24.4 14.5 24.5 17.3 24.1 18.3 21.1 18.6 16.4 18.7 13 18.5 11.8 17.7 10.8 16.8 10 16 10.8 15.2 11.8 14.3 13 13.5"></path><path d="M13 21.4C15.8 21.2 19.6 21.3 22 21.5 22.4 22.4 22.5 25.2 22.1 26.2 19.7 26.5 15.8 26.6 13 26.4 11.8 25.6 10.8 24.7 10 23.9 10.8 23.1 11.8 22.2 13 21.4"></path></svg><span style="font-size: 10px">Tidslinje</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9.4C6 8.4 6 5.6 7 4.4 7.6 3.7 8.8 3.7 9.4 4.4 10.4 5.6 10.4 8.4 9.4 9.4"></path><path d="M13.4 9.4C12.4 8.4 12.4 5.6 13.4 4.4 14 3.7 15.2 3.7 15.8 4.4 16.8 5.6 16.8 8.4 15.8 9.4"></path><path d="M19.8 9.4C18.8 8.4 18.8 5.6 19.8 4.4 20.4 3.7 21.6 3.7 22.2 4.4 23.2 5.6 23.2 8.4 22.2 9.4"></path><path d="M25.2 9.4C24.2 8.4 24.2 5.6 25.2 4.4 25.8 3.7 27 3.7 27.6 4.4 28.6 5.6 28.6 8.4 27.6 9.4"></path><path d="M4.4 9.2C4.2 12.6 4.3 24 4.7 27.4 10.4 28 21.6 28 27.3 27.4 27.7 24 27.8 12.6 27.6 9.2 20 8.6 12 8.6 4.4 9.2"></path><path d="M4.6 13.6C11 13.2 21 13.3 27.4 13.6"></path><rect x="8" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="8" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="21.4" width="2.6" height="2.6" rx="0.7"></rect></svg><span style="font-size: 10px">Kalender</span></span>
            </div>
          </div>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Två posttyper, en tråd.</strong> Åtgärd som ni gjort = Papper med fylld prick, kostnad och garanti. Händelse som bara hände huset = Fack med tom prick, ingen kostnad. Skillnaden är läsbar utan färg. Summan och PDF:en ligger högst upp, eftersom det är dem man kommer hit för — en logg utan värde öppnar ingen. <strong style="color: #F5EFE4">Datamodellen måste bära kostnad, leverantör, garantidatum, kvitto och foton från dag ett</strong>, annars går den här skärmen inte att fylla i efterhand.</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; width: 320px">
        <div style="font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7A6A57">16 · Karls vy · tilldelat till dig</div>
        <div style="width: 320px; background: #F5EFE4; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.5); position: relative">
          <div style="background: #2C2416; height: 28px; border-radius: 0 0 18px 18px; width: 100px; margin: 0 auto"></div>
          <div style="padding: 24px 20px 16px; min-height: 664px; display: flex; flex-direction: column">

            <div style="background: #2C2416; border-radius: 18px; padding: 14px; margin-bottom: 20px; display: flex; gap: 12px; align-items: flex-start">
              <span style="width: 26px; height: 26px; border-radius: 999px; background: #3A5A40; color: #F5EFE4; font-size: 11px; font-weight: 500; display: flex; align-items: center; justify-content: center; flex-shrink: 0">S</span>
              <div style="flex: 1">
                <div style="font-size: 13.5px; line-height: 1.5; color: #F5EFE4">Sara la <strong>Rensa hängrännan</strong> på dig.</div>
                <div style="font-size: 12px; color: #C4A98A; margin-top: 2px">Före hösten · Trädgård · ingen brådska den här veckan</div>
              </div>
            </div>

            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px">
              <span style="font-family: 'Fraunces', serif; font-size: 15px; color: #2C2416">Husplanen</span>
              <span style="width: 36px; height: 36px; border-radius: 999px; background: #A34E26; color: #FDFAF6; font-size: 13px; display: flex; align-items: center; justify-content: center">K</span>
            </div>
            <div style="font-size: 12px; color: #A34E26; margin: 4px 0 20px">Söndag 14 juni</div>

            <div style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #7A5E4C; font-weight: 500; margin-bottom: 8px">Ditt just nu</div>
            <h3 style="font-family: 'Fraunces', serif; font-size: 25px; font-weight: 400; color: #2C2416; margin: 0 0 8px; line-height: 1.25">Två saker ligger<br>på dig, Karl.</h3>
            <p style="font-size: 14px; line-height: 1.6; color: #7A5E4C; margin: 0 0 20px">Ingen av dem är akut. Ta dem när du har en förmiddag.</p>

            <div style="background: #FDFAF6; border: 1px solid #DDD2C2; border-radius: 18px; padding: 16px; margin-bottom: 8px">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px">
                <span style="width: 22px; height: 22px; border-radius: 999px; background: #3A5A40; color: #F5EFE4; font-size: 10px; font-weight: 500; display: flex; align-items: center; justify-content: center">S</span>
                <span style="font-size: 11px; letter-spacing: 1px; text-transform: uppercase; color: #7A5E4C; font-weight: 500">Sara planerade · idag</span>
              </div>
              <div style="font-family: 'Fraunces', serif; font-size: 18px; color: #2C2416; margin-bottom: 6px">Rensa hängrännan</div>
              <p style="font-size: 13px; line-height: 1.5; color: #4A3F35; margin: 0 0 12px">20 min · stege finns i garaget. Löven från björken sätter igen den varje höst.</p>
              <div style="display: flex; gap: 8px">
                <button style="flex: 1; min-height: 44px; background: #3A5A40; color: #F5EFE4; border: none; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500">Markera klar</button>
                <button style="min-height: 44px; padding: 0 16px; background: transparent; color: #7A5E4C; border: 1.5px solid #D9CFC4; border-radius: 14px; font-family: 'DM Sans', sans-serif; font-size: 13.5px">Inte jag</button>
              </div>
            </div>

            <div style="background: #FDFAF6; border: 1px solid #EDE4D3; border-radius: 10px; min-height: 56px; padding: 12px 14px; display: flex; align-items: center; gap: 12px; margin-bottom: 16px">
              <div style="flex: 1"><div style="font-size: 14px; color: #2C2416; font-weight: 500">Byta ut diskmaskin</div><div style="font-size: 12px; color: #7A5E4C">Kök · ni gör den tillsammans</div></div>
              <span style="font-size: 12px; color: #7A5E4C">2 tim</span>
            </div>

            <div style="border: 1.5px dashed #C4A98A; border-radius: 14px; padding: 12px 14px; display: flex; gap: 10px; align-items: flex-start">
              <p style="font-size: 12.5px; line-height: 1.5; color: #4A3F35; margin: 0">Du kan lägga till saker och markera dina klara. <strong style="color: #2C2416">Sara planerar</strong> — det du dumpar hamnar i hennes kö.</p>
            </div>

            <div style="margin-top: auto; padding-top: 16px; border-top: 1px solid #EDE4D3; display: flex; justify-content: space-between">
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #3A5A40; font-weight: 500"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 15.9C3 15.3 3.3 14.6 3.8 14.2 7.4 11.3 12.9 6.9 15.1 5.2 15.6 4.8 16.4 4.8 16.9 5.2 19.1 6.9 24.7 11.3 28.2 14.2 28.7 14.6 29 15.3 28.8 15.9"></path><path d="M6.6 13.6C6.4 17.6 6.5 22.4 6.8 25.6"></path><path d="M25.4 13.6C25.6 17.6 25.5 22.4 25.2 25.6"></path><path d="M16 20.8C14.5 19.5 12.6 18.3 12.7 16.5 12.8 15.2 13.8 14.4 15 14.5 15.5 14.5 16 14.9 16 14.9 16 14.9 16.5 14.4 17.1 14.5 18.3 14.5 19.3 15.3 19.3 16.6 19.3 18.4 17.5 19.5 16 20.8"></path><path d="M2.6 27.6C2.4 26 3.6 24.6 5.2 24.6 6.6 24.6 7.6 25.4 8 26.4 8.6 25.2 10 24.6 11.2 25.2"></path><path d="M20.8 25.2C22 24.6 23.4 25.2 24 26.4 24.4 25.4 25.4 24.6 26.8 24.6 28.4 24.6 29.6 26 29.4 27.6"></path><path d="M2.6 27.8C11.6 28.4 20.4 28.4 29.4 27.8"></path></svg><span style="font-size: 10px">Hem</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.4 5.4C7 5.5 6 5.8 5.8 6.4 5.2 9.2 5.4 23.4 5.9 26.4 9.6 27 16.4 26.9 19.6 26.4"></path><path d="M23.6 15.6C23.9 12 23.9 8.2 23.5 6.4 23.3 5.8 22.4 5.5 21 5.4"></path><path d="M10.8 8.2C10.2 8.2 9.8 7.6 9.9 6.4 10 5.2 10.8 4.6 12 4.6 15.4 4.4 17.4 4.5 19.4 4.6 20.6 4.7 21.2 5.4 21.2 6.6 21.2 7.8 20.8 8.3 20.2 8.3 17 8.6 14 8.6 10.8 8.2"></path><path d="M10 13.6C10.9 13.5 11.6 14.1 11.6 15 11.6 16 11 16.6 10 16.6 9.1 16.6 8.5 16 8.5 15.1 8.5 14.2 9.1 13.6 10 13.6"></path><path d="M9 15.2C9.6 15.8 10 16.4 10.3 16.8 11.2 15.4 12.2 14 13.2 13"></path><path d="M14.4 15.2C16.2 15 18.6 15.1 20.4 15.2"></path><path d="M10 19.6C10.9 19.5 11.6 20.1 11.6 21 11.6 22 11 22.6 10 22.6 9.1 22.6 8.5 22 8.5 21.1 8.5 20.2 9.1 19.6 10 19.6"></path><path d="M14.4 21.2C15.8 21 17.4 21.1 18.8 21.2"></path><path d="M18.8 27.2C19.2 25.8 19.6 24.4 20 23.6 22.4 21 25.4 18 27.2 16.2 28 16.4 29.2 17.6 29.4 18.4 27.6 20.4 24.6 23.4 22 26 21.2 26.4 19.8 26.9 18.8 27.2"></path><path d="M25.4 17.6C26.2 18.2 27.2 19.2 27.8 20"></path></svg><span style="font-size: 10px">Plan</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.4 3.6C6.2 12 6.6 20 6.4 28.4" stroke-dasharray="0.1 3.2"></path><path d="M6.4 6.4C7.5 6.4 8.2 7.1 8.2 8.1 8.2 9.1 7.5 9.8 6.4 9.8 5.4 9.8 4.7 9.1 4.7 8.1 4.7 7.1 5.4 6.4 6.4 6.4"></path><path d="M6.4 14.3C7.5 14.3 8.2 15 8.2 16 8.2 17 7.5 17.7 6.4 17.7 5.4 17.7 4.7 17 4.7 16 4.7 15 5.4 14.3 6.4 14.3"></path><path d="M6.4 22.2C7.5 22.2 8.2 22.9 8.2 23.9 8.2 24.9 7.5 25.6 6.4 25.6 5.4 25.6 4.7 24.9 4.7 23.9 4.7 22.9 5.4 22.2 6.4 22.2"></path><path d="M13 5.6C17 5.4 22.4 5.5 26 5.7 26.4 6.6 26.5 9.4 26.1 10.4 22.6 10.7 17 10.8 13 10.6 11.8 9.8 10.8 8.9 10 8.1 10.8 7.3 11.8 6.4 13 5.6"></path><path d="M13 13.5C16.4 13.3 21 13.4 24 13.6 24.4 14.5 24.5 17.3 24.1 18.3 21.1 18.6 16.4 18.7 13 18.5 11.8 17.7 10.8 16.8 10 16 10.8 15.2 11.8 14.3 13 13.5"></path><path d="M13 21.4C15.8 21.2 19.6 21.3 22 21.5 22.4 22.4 22.5 25.2 22.1 26.2 19.7 26.5 15.8 26.6 13 26.4 11.8 25.6 10.8 24.7 10 23.9 10.8 23.1 11.8 22.2 13 21.4"></path></svg><span style="font-size: 10px">Tidslinje</span></span>
              <span style="width: 66px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #7A5E4C"><svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9.4C6 8.4 6 5.6 7 4.4 7.6 3.7 8.8 3.7 9.4 4.4 10.4 5.6 10.4 8.4 9.4 9.4"></path><path d="M13.4 9.4C12.4 8.4 12.4 5.6 13.4 4.4 14 3.7 15.2 3.7 15.8 4.4 16.8 5.6 16.8 8.4 15.8 9.4"></path><path d="M19.8 9.4C18.8 8.4 18.8 5.6 19.8 4.4 20.4 3.7 21.6 3.7 22.2 4.4 23.2 5.6 23.2 8.4 22.2 9.4"></path><path d="M25.2 9.4C24.2 8.4 24.2 5.6 25.2 4.4 25.8 3.7 27 3.7 27.6 4.4 28.6 5.6 28.6 8.4 27.6 9.4"></path><path d="M4.4 9.2C4.2 12.6 4.3 24 4.7 27.4 10.4 28 21.6 28 27.3 27.4 27.7 24 27.8 12.6 27.6 9.2 20 8.6 12 8.6 4.4 9.2"></path><path d="M4.6 13.6C11 13.2 21 13.3 27.4 13.6"></path><rect x="8" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="16.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="8" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="14.6" y="21.4" width="2.6" height="2.6" rx="0.7"></rect><rect x="21.2" y="21.4" width="2.6" height="2.6" rx="0.7"></rect></svg><span style="font-size: 10px">Kalender</span></span>
            </div>
          </div>
        </div>
        <p style="font-size: 13px; line-height: 1.55; color: #C4A98A; margin: 0"><strong style="color: #F5EFE4">Notisen är en mening, inte ett märke.</strong> Den säger vem, vad och att det inte brådskar — den sista delen är vad som gör att Karl inte känner sig kommenderad. "Inte jag" finns för att en tilldelning måste kunna lämnas tillbaka utan konflikt; det skickar den till Saras kö igen. Rutan nederst är enda gången rollerna nämns i klartext, och den står i handlingen — inte i inställningarna.</p>
      </div>

    </div>
  </section>

  <footer style="border-top: 1px solid #3A3226; padding-top: 20px; max-width: 62em">
    <p style="font-size: 13.5px; line-height: 1.6; color: #C4A98A; margin: 0">Skärmarna räcker nu för ett bygge. Kvar som är billigt att lägga till i kod och dyrt att rita: tom Tidslinje, Historik-fliken i rumsdetaljen, och kvitto­uppladdningen. Husprofilen ovan är den fasta exempeldatan — använd samma adress, årtal, rum, personer och siffror i seedningen.</p>
  </footer>

</div>
</x-dc>
</body>
</html>
