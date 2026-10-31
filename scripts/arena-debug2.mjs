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
await send("Page.navigate",{url:"http://localhost:3000/arena?a=gandalf&b=durins-bane"},sid);await new Promise(r=>setTimeout(r,3000));
const checks=await ev(`({
  vfillW: !!document.getElementById("vfill-w"),
  vfillL: !!document.getElementById("vfill-l"),
  verdict: !!document.getElementById("verdict"),
  verdictTitle: !!document.getElementById("verdict-title"),
  verdictMargin: !!document.getElementById("verdict-margin"),
  verdictWhy: !!document.getElementById("verdict-why"),
  verdictScores: !!document.getElementById("verdict-scores"),
  againButtons: !!document.getElementById("again-buttons"),
  vfillWText: document.getElementById("vfill-w")?.outerHTML?.slice(0,80)||"",
})`);
console.log(JSON.stringify(checks,null,2));
ws.close();chrome.kill();try{rmSync(profile,{recursive:true,force:true});}catch{};process.exit(0);
