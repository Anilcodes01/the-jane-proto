"use client";
import { useEffect, useState } from "react";
const key="jane-demo-unlocked";
export function useDemoAccess(){
 const [unlocked,setUnlocked]=useState(false);
 useEffect(()=>{const sync=()=>{try{setUnlocked(localStorage.getItem(key)==="true");}catch{}};sync();addEventListener("jane-demo-access",sync);addEventListener("storage",sync);return()=>{removeEventListener("jane-demo-access",sync);removeEventListener("storage",sync);};},[]);
 return unlocked;
}
export default function DemoUnlock(){
 const [busy,setBusy]=useState(false);
 useEffect(()=>{if(!busy)return;const timer=setTimeout(()=>{try{localStorage.setItem(key,"true");}catch{}dispatchEvent(new Event("jane-demo-access"));},1300);return()=>clearTimeout(timer);},[busy]);
 return <div className={`demo-unlock ${busy?"unlocking":""}`} role="status"><span className="unlock-section-label">THE JANE PROTOCOL · FULL EDITION</span><h2>{busy?"Opening your next chapter…":"There’s more to discover."}</h2><p>Continue with lesson 4 and unlock the complete workbook.</p><button disabled={busy} onClick={()=>setBusy(true)}>{busy?"Unlocking…":"Unlock the workbook"}<span className="unlock-price">₹79 <span aria-hidden="true">↗</span></span></button><small>Demo only · No payment collected</small></div>;
}
