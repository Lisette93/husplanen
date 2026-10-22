import { openPage, setWidth, sleep } from "./cdp.mjs";
import { mk } from "./helpers.mjs";
const p = await openPage(); await setWidth(p, 375, 667); const h = mk(p);
await p.goto("/onboarding/dump"); await h.type("textarea", "a\nb"); await sleep(300);
p.mock.mode="ok"; await h.click("Sortera mina"); await sleep(3500);
console.log("visa:", await h.click("Visa 3 till"), await h.click("Visa 2 till")); await sleep(300);
const rows = await p.eval("[...document.querySelectorAll('main button')].map(b=>b.innerText.split(String.fromCharCode(10)).join(' / '))"); console.log(rows);
console.log("klick testrad:", await p.eval("(()=>{const b=[...document.querySelectorAll('main button')].find(b=>b.innerText.includes('Testuppgift ett'));if(!b)return 'NF';b.click();return 'ok'})()")); await sleep(500);
const href = await p.eval("[...document.querySelectorAll('a[href^=\"/plan/atgard-dump\"]')].map(a=>a.getAttribute('href'))");
console.log("nya länkar:", href);
if (href.length) { await h.link(href[0]); await sleep(3500); console.log("klick ny åtgärd:", await h.path(), "|", await p.eval("document.body.innerText.slice(0,200)")); }
// FAB position on tidslinje (client nav keeps state)
await p.goto("/tidslinje", 1500);
console.log("\nFAB:", await p.eval("(()=>{const a=document.querySelector('a[aria-label=\"Lägg till manuellt\"]');const r=a.getBoundingClientRect();return {top:r.top,bottom:r.bottom,innerH:innerHeight,docH:document.documentElement.scrollHeight}})()"));
await p.eval("scrollTo(0,0)"); 
const nav = await p.eval("(()=>{const n=document.querySelector('nav');const r=n.getBoundingClientRect();return {top:r.top,bottom:r.bottom}})()"); console.log("nav at scroll 0:", nav);
p.close();
