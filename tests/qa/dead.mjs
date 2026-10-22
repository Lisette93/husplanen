import { openPage, setWidth, sleep } from "./cdp.mjs";
const p = await openPage(); await setWidth(p, 375, 667);
p.mock.mode = "500";
const SCREENS = ["/", "/plan", "/tidslinje", "/kalender", "/onboarding/hus", "/onboarding/rum", "/onboarding/dela", "/onboarding/dump", "/plan/atgard-kok-flakt", "/plan/atgard-badrum-kran", "/plan/rum/badrum", "/plan/rum/sovrum", "/plan/rum/badrum/redigera", "/plan/rum/sovrum/redigera", "/plan/rum/ny", "/tidslinje/ny"];
const PRE = { "/plan#rum": "Rum", "/onboarding/dela#flera": "Vi är flera" };
const SIG = "(()=>{let s=location.pathname+'|'+document.body.innerHTML;let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return location.pathname+'#'+h+'#'+(document.activeElement?.tagName||'')})()";
const LIST = "[...document.querySelectorAll('button:not([aria-hidden=true]),a[href],[role=button]')].map((e,i)=>({i,t:(e.getAttribute('aria-label')||e.innerText).trim().replace(/\s+/g,' ').slice(0,45),dis:e.disabled,tag:e.tagName}))";
const all = [...SCREENS, "/plan#rum", "/onboarding/dela#flera", "/plan/rum/badrum#Historik", "/plan/rum/badrum#Åtgärder"];
const dead = [];
for (const s of all) {
  const [path, pre] = s.split("#");
  const doPre = async () => { if (!pre) return; const lbl = PRE[s] || pre; await p.eval(`[...document.querySelectorAll('button,label,[role=tab]')].find(e=>e.textContent.trim().startsWith(${JSON.stringify(lbl)}))?.click()`); await sleep(400); };
  await p.goto(path, 900); await doPre();
  const items = await p.eval(LIST);
  for (const it of items) {
    if (it.dis) { continue; }
    await p.goto(path, 700); await doPre();
    const before = await p.eval(SIG);
    await p.eval(`(()=>{const e=[...document.querySelectorAll('button:not([aria-hidden=true]),a[href],[role=button]')][${it.i}];e&&e.click()})()`);
    await sleep(900);
    const after = await p.eval(SIG);
    const changed = before.split('#')[0] !== after.split('#')[0] ? "nav->" + after.split('#')[0] : before.split('#')[1] !== after.split('#')[1] ? "dom" : "INGEN";
    if (changed === "INGEN" || changed.includes("nav->/plan/atgard-dump")) dead.push(`${s} :: ${it.tag} "${it.t}"`);
    console.log(`${s} :: ${it.tag} "${it.t}" -> ${changed}`);
  }
}
console.log("\nINGEN EFFEKT:\n" + dead.join("\n"));
p.close();
