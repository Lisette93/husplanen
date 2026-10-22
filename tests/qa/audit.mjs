import { openPage, setWidth, sleep } from "./cdp.mjs";
import fs from "node:fs";
const AXE = fs.readFileSync(new URL("../../node_modules/axe-core/axe.min.js", import.meta.url), "utf8");
const clickText = (t) => `(()=>{const el=[...document.querySelectorAll('button,a,label,[role=tab]')].find(e=>e.textContent.trim().startsWith(${JSON.stringify(t)}));if(!el)return 'NOTFOUND';el.click();return 'ok'})()`;
const SCREENS = [
  ["Hem", "/"], ["Plan/Åtgärder", "/plan"], ["Plan/Rum", "/plan", ["Rum"]],
  ["Tidslinje", "/tidslinje"], ["Kalender", "/kalender"],
  ["Onb hus", "/onboarding/hus"], ["Onb hus exakt år", "/onboarding/hus", ["Jag vet exakt år"]],
  ["Onb rum", "/onboarding/rum"], ["Onb rum dialog", "/onboarding/rum", ["Lägg till eget rum"]],
  ["Onb dela", "/onboarding/dela"], ["Onb dela flera", "/onboarding/dela", ["Vi är flera"]],
  ["Onb dump", "/onboarding/dump"], ["Sortering fel (direkt, tom text)", "/onboarding/sortering", [], 2500],
  ["Uppgiftsdetalj", "/plan/atgard-kok-flakt"], ["Uppgiftsdetalj Tilldela-dialog", "/plan/atgard-kok-flakt", ["Ni gör den tillsammans","Du gör den här","Tilldelad","Ingen tilldelad"]],
  ["Uppgiftsdetalj Tidslinje-dialog", "/plan/atgard-kok-flakt", ["Markera klar"]],
  ["Rumsdetalj Fakta", "/plan/rum/badrum"], ["Rumsdetalj Åtgärder", "/plan/rum/badrum", ["Åtgärder"]], ["Rumsdetalj Historik", "/plan/rum/badrum", ["Historik"]],
  ["Rumsdetalj okänt", "/plan/rum/finnsinte"],
  ["Redigera rum (blockerat)", "/plan/rum/badrum/redigera"], ["Redigera rum Flytta-select", "/plan/rum/badrum/redigera", ["Flytta allt"]],
  ["Redigera rum ta bort-dialog", "/plan/rum/sovrum/redigera", ["Ta bort rum"]],
  ["Nytt rum", "/plan/rum/ny"], ["Ny tidslinjepost", "/tidslinje/ny"], ["Ny tidslinjepost händelse", "/tidslinje/ny", ["Något som hände huset"]],
  ["Demo", "/demo"], ["404", "/plan/finnsinte"],
];
const MEASURE = `(()=>{
  const W=innerWidth, out={scrollW:document.documentElement.scrollWidth, W, H:innerHeight, offRight:[], small:[], clipped:[]};
  const vis=e=>{const s=getComputedStyle(e);return s.visibility!=='hidden'&&s.display!=='none'&&e.getClientRects().length};
  const name=e=>(e.getAttribute('aria-label')||e.textContent||e.getAttribute('placeholder')||e.tagName).trim().replace(/\s+/g,' ').slice(0,40);
  for(const e of document.querySelectorAll('body *')){ if(!vis(e))continue; const r=e.getBoundingClientRect(); if(r.width&&r.right>W+1&&!e.closest('.sr-only')&&!e.classList.contains('sr-only')) out.offRight.push(e.tagName+' "'+name(e)+'" right='+Math.round(r.right));
    if(e.children.length===0 && e.scrollWidth>e.clientWidth+1 && getComputedStyle(e).overflow!=='visible') out.clipped.push(name(e)); }
  const targets=[...document.querySelectorAll('a[href],button,select,textarea,input:not(.sr-only):not([type=hidden]),label:has(input.sr-only),[role=tab]')].filter(vis).filter(e=>!(e.tagName==='BUTTON'&&e.getAttribute('aria-hidden')==='true'));
  for(const e of targets){const r=e.getBoundingClientRect(); if(r.width<44||r.height<44) out.small.push(e.tagName.toLowerCase()+' "'+name(e)+'" '+Math.round(r.width)+'x'+Math.round(r.height));}
  out.offRight=[...new Set(out.offRight)].slice(0,8); return out;})()`;
const p = await openPage();
const results = [];
for (const [navn, path, clicks = [], wait = 1200] of SCREENS) {
  for (const w of [320, 375]) {
    await setWidth(p, w);
    p.console.length = 0;
    await p.goto(path, wait);
    for (const c of clicks) { const r = await p.eval(clickText(c)); if (r === 'ok') { await sleep(500); break; } }
    const m = await p.eval(MEASURE);
    let axe = null;
    if (w === 375) {
      await p.eval(AXE + ";1");
      axe = await p.eval(`axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}}).then(r=>r.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,nodes:v.nodes.slice(0,6).map(x=>x.target.join(' ')+' | '+(x.any[0]?.message||x.failureSummary||'').slice(0,160))})))`);
    }
    results.push({ navn, path, w, url: await p.eval("location.pathname"), ...m, console: [...p.console], axe });
  }
}
fs.writeFileSync(process.argv[2], JSON.stringify(results, null, 1));
p.close(); console.log("done", results.length);
