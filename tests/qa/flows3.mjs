import { openPage, setWidth, sleep } from "./cdp.mjs";
import { mk } from "./helpers.mjs";
const p = await openPage(); await setWidth(p, 375, 667); const h = mk(p);
// 1 Tillbaka on direct entry
try{await p.goto("/plan/rum/badrum", 1500); await p.eval("document.querySelector('button[aria-label=Tillbaka]').click()");}catch(e){} await sleep(1500);
console.log("1 Tillbaka direkt:", await p.eval("location.href"));
try{await p.goto("/plan/atgard-kok-flakt", 1500); await h.click("← Tillbaka");}catch(e){} await sleep(1500); console.log("1b:", await p.eval("location.href"));
// router availability
await p.goto("/", 1500); console.log("next.router:", await p.eval("typeof window.next?.router?.push"));
const nav = async (path) => { await p.eval(`window.next.router.push(${JSON.stringify(path)})`); await sleep(1500); };
// 2 rename Badrum
await nav("/plan/rum/badrum/redigera"); await h.type("input[type=text], main input:not([type=radio])", "Stora badrummet"); await sleep(200); await h.click("Spara"); await sleep(1200);
console.log("2 efter spara:", await h.path());
await nav("/tidslinje"); console.log("2 tidslinje rumsnamn:", await p.eval("[...document.querySelectorAll('main div')].map(d=>d.innerText).filter(t=>/ · /.test(t)&&t.length<40).slice(0,8)"));
await nav("/"); console.log("2 hem:", await h.txt());
// 3 new room + post with cost
await nav("/plan/rum/ny"); await h.type("main input:not([type=radio])", "Snickarbod"); await sleep(200); await h.click("Spara"); await sleep(1200);
await nav("/tidslinje"); const sumBefore = await p.eval("document.querySelector('main .font-fraunces.text-2xl')?.innerText");
await nav("/tidslinje/ny"); const opts = await p.eval("[...document.querySelectorAll('select option')].map(o=>o.value)"); console.log("3 rum-options:", opts);
await h.type("main input[type=text]", "Testpost"); await h.type("select", opts.find(o=>o.startsWith("snickarbod"))); await h.type("input[type=number]", "5000"); await sleep(200);
await h.click("Spara i Tidslinjen"); await sleep(1500);
console.log("3 summa före/efter:", sumBefore, "/", await p.eval("document.querySelector('main .font-fraunces.text-2xl')?.innerText"));
console.log("3 ny post rad:", await p.eval("[...document.querySelectorAll('main div')].map(d=>d.innerText).filter(t=>t.includes('Testpost')).slice(-1)[0]?.split(String.fromCharCode(10)).join(' | ')"));
// 4 Home: mark all done
await nav("/");
for (let i=0;i<8;i++){ const r = await h.click("Markera klar"); if (r!=='ok') break; await sleep(500); await h.click("Hoppa över"); await sleep(500); }
console.log("4 hem tomt:", await h.txt());
// 5 Plan empty: mark all via details
await nav("/plan");
for (let i=0;i<12;i++){
  const pending = await p.eval("(()=>{const b=[...document.querySelectorAll('main button')].find(b=>b.innerText.trim()==='Bekräfta');if(b){b.click();return 'b'}return ''})()"); if (pending) { await sleep(400); continue; }
  const comp = await p.eval("(()=>{const b=document.querySelector('main button.border-dashed, main button[class*=streckad].w-full');return ''})()");
  const a = await p.eval("(()=>{const a=[...document.querySelectorAll('main a[href^=\"/plan/atgard\"]')][0];return a?a.getAttribute('href'):''})()");
  if (!a) break; await nav(a); await h.click("Markera klar"); await sleep(400); await h.click("Hoppa över"); await sleep(300); await nav("/plan");
}
console.log("5 plan:", await h.txt());
p.close();
