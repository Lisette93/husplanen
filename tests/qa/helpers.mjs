import { sleep } from "./cdp.mjs";
export const mk = (p) => ({
  txt: () => p.eval("(document.querySelector('[role=dialog]')||document.querySelector('main')||document.body).innerText.split(String.fromCharCode(10)).filter(Boolean).join(' | ').slice(0,500)"),
  click: (t) => p.eval(`(()=>{const el=[...document.querySelectorAll('button,a,label,[role=tab]')].find(e=>e.textContent.trim().startsWith(${JSON.stringify(t)}));if(!el)return 'NOTFOUND';el.click();return 'ok'})()`),
  type: (sel, val) => p.eval(`(()=>{const t=document.querySelector(${JSON.stringify(sel)});if(!t)return 'NOTFOUND';const proto=t.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:t.tagName==='SELECT'?HTMLSelectElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(t,${JSON.stringify(val)});t.dispatchEvent(new Event(t.tagName==='SELECT'?'change':'input',{bubbles:true}));return 'ok'})()`),
  path: () => p.eval("location.pathname"),
  link: (href) => p.eval(`(()=>{const a=document.querySelector('a[href="${href}"]');if(!a)return 'NOTFOUND';a.click();return 'ok'})()`),
});
