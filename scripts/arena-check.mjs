import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const profile = mkdtempSync(join(tmpdir(), "wm-chrome-"));
const chrome = spawn(CHROME, ["--headless=new","--disable-gpu","--no-first-run","--remote-debugging-port=0",
  `--user-data-dir=${profile}`,"--window-size=1280,900","about:blank"], { stdio: ["ignore","pipe","pipe"] });
const wsUrl = await new Promise((res, rej) => { let buf=""; const t=setTimeout(()=>rej(new Error("no chrome")),30000);
  chrome.stderr.on("data",d=>{buf+=d;const m=buf.match(/ws:\/\/[^\s]+/);if(m){clearTimeout(t);res(m[0]);}});});
const ws=new WebSocket(wsUrl); await new Promise(r=>(ws.onopen=r));
let id=0; const pending=new Map(); const events=[];
ws.onmessage=m=>{const msg=JSON.parse(m.data); if(msg.id&&pending.has(msg.id)){pending.get(msg.id)(msg);pending.delete(msg.id);}else if(msg.method)events.push(msg);};
const send=(m,p={},sid)=>new Promise(r=>{const n=++id;pending.set(n,r);ws.send(JSON.stringify({id:n,method:m,params:p,...(sid?{sessionId:sid}:{})}));});
const {result:t}=await send("Target.getTargets");
const page=t.targetInfos.find(x=>x.type==="page");
const {result:a}=await send("Target.attachToTarget",{targetId:page.targetId,flatten:true}); const sid=a.sessionId;
await send("Page.enable",{},sid);await send("Runtime.enable",{},sid);await send("Log.enable",{},sid);
const ev=e=>send("Runtime.evaluate",{expression:e,returnByValue:true,awaitPromise:true},sid).then(r=>r.result?.result?.value??r.result?.result?.description??null);
const base=process.argv[2]||"http://localhost:3000";
const out={};

await send("Page.navigate",{url:`${base}/arena?a=gandalf&b=durins-bane`},sid); await new Promise(r=>setTimeout(r,3000));
out.cardA=await ev(`document.getElementById("name-a")?.textContent`);
out.cardB=await ev(`document.getElementById("name-b")?.textContent`);
out.powerA=await ev(`document.getElementById("power-a")?.textContent`);

await ev(`document.getElementById("resolve-btn")?.click(); 1`); await new Promise(r=>setTimeout(r,2500));
out.title=await ev(`document.getElementById("verdict-title")?.textContent`);
out.margin=await ev(`document.getElementById("verdict-margin")?.textContent`);
out.why=await ev(`document.getElementById("verdict-why")?.textContent`);
out.win=await ev(`document.querySelector(".victorious")?.querySelector(".name")?.textContent`);
out.history=await ev(`document.querySelectorAll("#history-list li").length`);
out.footer=await ev(`document.getElementById("roster-count")?.textContent`);
out.url=await ev(`location.search`);

const problems=[]; for(const e of events){if(e.method==="Runtime.exceptionThrown")problems.push("exception: "+(e.params.exceptionDetails.exception?.description||e.params.exceptionDetails.text)); if(e.method==="Log.entryAdded"&&["error","warning"].includes(e.params.entry.level))problems.push(`log.${e.params.entry.level}: ${e.params.entry.text}`);}
out.problems=problems;
console.log(JSON.stringify(out,null,2));
ws.close();chrome.kill(); try{rmSync(profile,{recursive:true,force:true});}catch{}; process.exit(0);
