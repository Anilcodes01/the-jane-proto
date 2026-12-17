"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import DemoUnlock, { useDemoAccess } from "../demo-access";
import "../demo-access.css";
import PageZoom, { type ZoomTouch } from "./page-zoom";
import type { PhysicalBookHandle } from "./physical-book";
import "./physical-book.css";
import "./scroll-book.css";

const PhysicalBook = dynamic(() => import("./physical-book"), { ssr: false, loading: () => <span className="book-loading">Preparing the book…</span> });
const noop = () => {};

export default function ScrollBook() {
  const unlocked=useDemoAccess();
  const section = useRef<HTMLElement>(null);
  const reveal = useRef<HTMLDivElement>(null);
  const book = useRef<PhysicalBookHandle>(null);
  const [zoom,setZoom] = useState<{page:number;touches?:ZoomTouch[]}|null>(null);
  const [revealed,setRevealed] = useState(false);
  const [page,setPage] = useState(1);
  const [sound,setSound] = useState(false);
  const [mounted,setMounted] = useState(false);
  const onPage = useCallback((p:number) => setPage(p),[]);
  useEffect(()=>{
    const root=section.current;if(!root)return;
    let raf=0;
    const update=()=>{raf=0;const rect=root.getBoundingClientRect();const vh=window.innerHeight;
      const travel=Math.max(0,-rect.top);
      const progress=Math.max(0,Math.min(1,travel/(vh*.65)));
      if(reveal.current){reveal.current.style.opacity=String(progress);reveal.current.style.transform=`translateY(${(1-progress)*80}px) scale(${.88+progress*.12})`;}
      setRevealed(progress>=.995);
      if(rect.top<vh*1.5)setMounted(true);
    };
    const scroll=()=>{if(!raf)raf=requestAnimationFrame(update);};
    update();window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",scroll);
    return()=>{cancelAnimationFrame(raf);window.removeEventListener("scroll",scroll);window.removeEventListener("resize",scroll);};
  },[]);
  return <section className="scroll-book" ref={section} aria-label="The Jane Protocol interactive book">
    <div className="scroll-book-sticky"><div className="scroll-book-reveal" ref={reveal}>
      <div className="scroll-book-stage" inert={!revealed}>{mounted&&<PhysicalBook ref={book} initialPage={1} unlocked={unlocked} bookmarks={[]} soundEnabled={sound} onPageChange={onPage} onOrientationChange={noop} onZoom={(page,touches)=>setZoom({page,touches})} onRiffleChange={noop}/>}</div>
      {!unlocked&&page>=10&&page<=125&&<div className="book-access-overlay"><DemoUnlock/></div>}
      <div className="scroll-book-caption"><span>{page===1?"THE JANE PROTOCOL":page===126?"THE END":`PAGE ${String(page).padStart(3,"0")} / 125`}</span><span className="book-drag-instruction" data-visible={revealed}>Drag the cover and pages to open</span></div>
      <button className="book-sound" aria-pressed={sound} onClick={()=>{book.current?.enableSound(!sound);setSound(!sound);}}>{sound?"Sound on":"Enable paper sounds"}<span aria-hidden="true">{sound?"♪":"♩"}</span></button>
    </div></div>
    {zoom&&<PageZoom page={zoom.page} touches={zoom.touches} onClose={()=>setZoom(null)}/>}
  </section>;
}
