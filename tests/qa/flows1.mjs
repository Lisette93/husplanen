import { openPage, setWidth, sleep } from "./cdp.mjs";
import { mk } from "./helpers.mjs";
const p = await openPage(); await setWidth(p, 375, 667); const h = mk(p);
await p.goto("/onboarding/dump"); console.log(await h.type("textarea", "kranen droppar\nmåla staket")); await sleep(300);
p.mock.mode="500"; console.log("B click sortera:", await h.click("Sortera mina")); await sleep(2500); console.log("B:", await h.path(), await h.txt());
p.mock.mode="html500"; console.log("B2 retry:", await h.click("Försök igen")); await sleep(2500); console.log("B2:", await h.txt());
p.mock.mode="ok"; p.mock.delayMs=12000; await h.click("Försök igen"); await sleep(8000); console.log("\nSLOW after 8s:", await h.path(), await h.txt());
console.log("Avbryt:", await h.click("Avbryt")); await sleep(6000); console.log("after avbryt +6s:", await h.path(), await h.txt());
p.mock.delayMs=0;
console.log("dumptext kvar:", JSON.stringify(await p.eval("document.querySelector('textarea')?.value")));
await h.click("Sortera mina"); await sleep(3500); console.log("\nC efter sortering:", await h.path(), await h.txt());
console.log("bekräfta:", await h.click("Bekräfta")); await sleep(500);
const href = await p.eval("[...document.querySelectorAll('a[href^=\"/plan/atgard-dump\"]')].map(a=>a.getAttribute('href'))");
console.log("nya länkar:", href);
if (href.length) { await h.link(href[0]); await sleep(3000); console.log("C klick ny åtgärd:", await h.path(), await p.eval("document.body.innerText.slice(0,200)")); }
p.close();
