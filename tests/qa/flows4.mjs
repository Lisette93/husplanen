import { openPage, setWidth, sleep } from "./cdp.mjs";
import { mk } from "./helpers.mjs";
const p = await openPage(); await setWidth(p, 375, 667); const h = mk(p);
await p.goto("/", 1500);
const nav = async (path) => { await p.eval(`window.next.router.push(${JSON.stringify(path)})`); await sleep(1500); };
await nav("/plan/rum/ny"); await h.type("main input:not([type=radio])", "Snickarbod"); await sleep(200); await h.click("Spara"); await sleep(1200);
await nav("/tidslinje/ny"); const opts = await p.eval("[...document.querySelectorAll('select option')].map(o=>o.value)");
await h.type("main input[type=text]", "Testpost"); await h.type("select", opts.find(o=>o.startsWith("snickarbod"))); await sleep(200);
await h.click("Spara i Tidslinjen"); await sleep(1500);
console.log("post:", await p.eval("(()=>{const el=[...document.querySelectorAll('main *')].find(e=>e.children.length===0&&e.textContent==='Testpost');return el.parentElement.innerText.split(String.fromCharCode(10)).join(' | ')})()"));
// Plan rum-flik shows new room under Inne; open its rumsdetalj Historik
await nav("/plan/rum/" + opts.find(o=>o.startsWith("snickarbod"))); await h.click("Historik"); await sleep(300); console.log("rumsdetalj historik:", await h.txt());
// home: avatar clickable?
await nav("/"); console.log("avatar är länk/knapp:", await p.eval("(()=>{const a=[...document.querySelectorAll('main span')].find(s=>s.textContent==='K'&&s.className.includes('rounded-pill'));return a?(a.closest('a,button')?'ja':'nej'):'hittas ej'})()"));
p.close();
