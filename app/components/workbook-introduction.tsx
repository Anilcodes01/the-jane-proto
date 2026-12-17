"use client";

import { useEffect, useRef } from "react";

export default function WorkbookIntroduction() {
  const section=useRef<HTMLElement>(null);
  useEffect(()=>{
    const root=section.current;if(!root)return;
    const media=matchMedia("(prefers-reduced-motion: reduce)");let frame=0;
    const render=()=>{
      frame=0;const rect=root.getBoundingClientRect();
      const progress=Math.max(0,Math.min(1,-rect.top/(rect.height-innerHeight)));
      root.dataset.animated="true";
      root.querySelectorAll<HTMLElement>("[data-intro-part]").forEach((part,i)=>{
        const p=media.matches?1:Math.max(0,Math.min(1,(progress-i*.19)/.27));
        const eased=1-Math.pow(1-p,3);
        part.style.opacity=String(eased);
        part.style.transform=`translateY(${(1-eased)*30}px)`;
        part.style.clipPath=`inset(0 0 ${(1-eased)*100}% 0)`;
      });
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(render);};
    schedule();addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule);media.addEventListener("change",schedule);
    return()=>{cancelAnimationFrame(frame);removeEventListener("scroll",schedule);removeEventListener("resize",schedule);media.removeEventListener("change",schedule);};
  },[]);
  return <section ref={section} className="workbook-introduction" aria-labelledby="workbook-introduction-title"><div className="introduction-sticky"><div className="introduction-copy">
    <h1 id="workbook-introduction-title" data-intro-part>Turn curiosity into a daily practice.</h1>
    <p data-intro-part>The Jane Protocol is an illustrated workbook for practising observation, memory, questioning and practical mentalism—through explanations, worked examples and exercises.</p>
    <p className="workbook-introduction-facts" data-intro-part>100 protocols · 125 pages · Digital PDF · ₹79</p>
  </div></div></section>;
}
