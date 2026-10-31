import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe";
const profile=mkdtempSync(join(tmpdir(),"wm-chrome-"));
const chrome=spawn(CHROME,["--headless=new","--disable-gpu","--no-first-run","--remote-debugging-port=0",`--user-data-dir=${profile}`,"--window-size=1280,900","about:blank"],{stdio:["ignore","pipe","pipe"]});
const wsUrl=await new Promise((res,rej)=>{let b="";const t=setTimeout(()=>rej(new Error("no chrome")),30000);chrome.stderr.on("data",d=>{b+=d;const m=b.match(/ws:\/\/[^\s]+/);if(m){clearTimeout(t);res(m[0]);}});});
const ws=new WebSocket(wsUrl);await new Promise(r=>(ws.onopen=r));let id=0;const p=new Map();ws.onmessage=m=>{const msg=JSON.parse(m.data);if(msg.id&&p.has(msg.id)){p.get(msg.id)(msg);p.delete(msg.id);}};
const send=(m,o={},s)=>new Promise(r=>{const n=++id;p.set(n,r);ws.send(JSON.stringify({id:n,method:m,params:o,...(s?{sessionId:s}:{})}));});
const {result:t}=await send("Target.getTargets");
const page=t.targetInfos.find(x=>x.type==="page");const {result:a}=await send("Target.attachToTarget",{targetId:page.targetId,flatten:true});const sid=a.sessionId;
await send("Page.enable",{},sid);await send("Runtime.enable",{},sid);await send("Log.enable",{},sid);
const ev=e=>send("Runtime.evaluate",{expression:e,returnByValue:true,awaitPromise:true},sid).then(r=>r.result?.result?.value??r.result?.result?.description??null);
await send("Page.navigate",{url:"http://localhost:3000/arena?a=gandalf&b=durins-bane"},sid);await new Promise(r=>setTimeout(r,3500));
// Wrap functions using Object.defineProperty to bypass const reassignment
const inj=await ev(`try {
  const _loadHistory = loadHistory;
  Object.defineProperty(window, "loadHistory", { configurable: true, get: () => loadHistory, set: (v) => { loadHistory = v; } });
  const _loadHistoryOrig = loadHistory;
  window.loadHistory = function(...a) { window.loadHistoryTrace.push({t:Date.now(),args:arguments}); return _loadHistoryOrig.apply(this, arguments); };
  
  const _showVerdictOrig = showVerdict;
  window.showVerdict = function(r) { window.showVerdictTrace.push({t:Date.now(),r:r?.winner?.name}); return _showVerdictOrig.apply(this, arguments); };
  
  const _recordMatchupOrig = recordMatchup;
  window.recordMatchup = function(...a) { window.recordMatchupTrace.push({t:Date.now(),args:arguments}); return _recordMatchupOrig.apply(this, arguments); };
  
  const _clearResultOrig = clearResult;
  window.clearResult = function(...a) { window.clearResultTrace.push({t:Date.now(),args:arguments}); return _clearResultOrig.apply(this, arguments); };
  
  window.loadHistoryTrace = []; window.showVerdictTrace = []; window.recordMatchupTrace = []; window.clearResultTrace = [];
  localStorage.clear();
  "OK";
} catch(e) { "ERR: " + e.message }`);
console.log("INJECTION:", await ev(`try { const _loadHistory = loadHistory; Object.defineProperty(window, "loadHistory", { configurable: true, get: () => loadHistory, set: (v) => { loadHistory = v; } }); const _loadHistoryOrig = loadHistory; window.loadHistory = function(...a) { window.loadHistoryTrace.push({t:Date.now(),args:arguments}); return _loadHistoryOrig.apply(this, arguments); }; window.showVerdictTrace=[]; window.showVerdictTrace=[]; window.recordMatchupTrace=[]; window.clearResultTrace=[]; localStorage.clear(); "OK" } catch(e) { "ERR: " + e.message }`));
console.log("INJECTION:", await ev(`try { const _showVerdictOrig = showVerdict; window.showVerdict = function(r) { window.showVerdictTrace.push({t:Date.now(),r:r?.winner?.name}); return _showVerdictOrig.apply(this, arguments); }; window.recordMatchupTrace=[]; const _recordMatchupOrig = recordMatchup; window.recordMatchup = function(...a) { window.recordMatchupTrace.push({t:Date.now(),args:arguments}); return _recordMatchupOrig.apply(this, arguments); }; window.clearResultTrace=[]; const _clearResultOrig = clearResult; window.clearResult = function(...a) { window.clearResultTrace.push({t:Date.now(),args:arguments}); return _clearResultOrig.apply(this, arguments); }; localStorage.clear(); "OK" } catch(e) { "ERR: " + e.message }`));
await new Promise(r=>setTimeout(r,500));
await ev(`document.getElementById("resolve-btn").click()`);
await new Promise(r=>setTimeout(r,4000));
const out=await ev(`({verdict:{hidden:document.getElementById("verdict").hidden, title:document.getElementById("verdict-title").textContent, margin:document.getElementById("verdict-margin").textContent, why:document.getElementById("verdict-why").textContent}, history:document.querySelectorAll("#history-list li").length, loadHistoryTrace:window.loadHistoryTrace, showVerdictTrace:window.showVerdictTrace, recordMatchupTrace:window.recordMatchupTrace, clearResultTrace:window.clearResultTrace})`);
console.log("OUT:", JSON.stringify(out, null, 2));
ws.close();chrome.kill();try{rmSync(profile,{recursive:true,force:true});}catch{};process.exit(0);
