import { openPage, setWidth, sleep } from "./cdp-prod.mjs";
const p = await openPage(); await setWidth(p, 375, 667);
for (const path of ["/tidslinje/ny", "/", "/plan", "/tidslinje", "/plan/rum/badrum", "/onboarding/hus"]) { p.console.length = 0; await p.goto(path, 1500); console.log(path, p.console.length ? p.console.map(c=>c.slice(0,200)) : "inga konsolfel", "| fokus:", await p.eval("document.activeElement.tagName")); }
p.close();
