export const BASE = "http://localhost:3000";
export async function openPage() {
  const t = await (await fetch("http://localhost:9333/json/new?about:blank", { method: "PUT" })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r));
  let id = 0; const pending = new Map(); const listeners = [];
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); if (m.error) p.rej(new Error(JSON.stringify(m.error))); else p.res(m.result); }
    else if (m.method) listeners.forEach((l) => l(m));
  });
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
  const p = {
    send, on: (f) => listeners.push(f),
    console: [],
    mock: { mode: "ok", delayMs: 0 },
    async eval(expr) { const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; },
    async goto(path, waitMs = 1200) { await send("Page.navigate", { url: BASE + path }); await waitLoad(); await sleep(waitMs); },
    close() { ws.close(); },
  };
  let loadRes = null; const waitLoad = () => new Promise((r) => { loadRes = r; setTimeout(r, 15000); });
  p.on((m) => {
    if (m.method === "Page.loadEventFired" && loadRes) { loadRes(); loadRes = null; }
    if (m.method === "Runtime.consoleAPICalled" && (m.params.type === "error" || m.params.type === "warning")) p.console.push(m.params.type + ": " + m.params.args.map((a) => a.value ?? a.description ?? "").join(" ").slice(0, 6000));
    if (m.method === "Runtime.exceptionThrown") p.console.push("exception: " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).slice(0, 300));
    if (m.method === "Log.entryAdded" && m.params.entry.level === "error") p.console.push("log: " + m.params.entry.text.slice(0, 200) + " " + (m.params.entry.url || ""));
    if (m.method === "Fetch.requestPaused") handleFetch(m.params);
  });
  async function handleFetch(params) {
    const { mode, delayMs } = p.mock;
    if (delayMs) await sleep(delayMs);
    if (mode === "pass") { await send("Fetch.continueRequest", { requestId: params.requestId }); return; }
    let status = 200, body;
    if (mode === "ok") body = { ok: true, forslag: [
      { rubrik: "Testuppgift ett", rumId: "kok", prioritet: "Gör snart", insats: "Liten insats", tidsuppskattning: "30 min", motivering: "Testmotivering.", traffatRum: true },
      { rubrik: "Testuppgift två", rumId: "badrum", prioritet: "Kan vänta", insats: "Medel insats", tidsuppskattning: "2 timmar", motivering: "Testmotivering två.", traffatRum: true } ] };
    else if (mode === "500") { status = 500; body = { ok: false, error: "Kunde inte nå modellen just nu." }; }
    else if (mode === "html500") { status = 500; body = null; }
    const raw = body ? JSON.stringify(body) : "<html>Internal Server Error</html>";
    await send("Fetch.fulfillRequest", { requestId: params.requestId, responseCode: status, responseHeaders: [{ name: "Content-Type", value: body ? "application/json" : "text/html" }], body: Buffer.from(raw).toString("base64") });
  }
  await send("Page.enable"); await send("Runtime.enable"); await send("Log.enable");
  await send("Fetch.enable", { patterns: [{ urlPattern: "*api/parse-dump*" }] });
  return p;
}
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function setWidth(p, w, h = 700) { await p.send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 2, mobile: true }); await p.send("Emulation.setTouchEmulationEnabled", { enabled: true }); }
