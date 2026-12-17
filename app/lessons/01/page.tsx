"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Focus } from "./studio-scene";
import type { Speaker, Speech } from "./character-dialogue";
import "./story.css";

const StudioScene = dynamic(() => import("./studio-scene"), { ssr: false, loading: () => <div className="scene-loading"><span className="loading-mark">✳</span>Opening the studio…</div> });
const impressions = ["She wants this meeting to end.", "She might be waiting for someone.", "I can’t tell from the glances alone."];
const explanations = ["She’s waiting for a delivery.", "She wants to leave the meeting.", "She heard something outside.", "She’s keeping an eye out for a visitor."];
const questions = ["Am I boring you?", "Are you waiting for someone?", "I noticed you looking toward the entrance. Is there something we should account for?"];
const practiceStatements = ["The email has no attachment.", "The sender doesn’t care about the project.", "The file might have been sent separately."];
const cameraNames: Record<Focus,string> = { room: "Studio overview", eli: "Eli", maya: "Maya", table: "Worktable", door: "Entrance" };

const dialogue: Record<number, { speaker: Speaker; text: string }[]> = {
  1: [
    { speaker: "eli", text: "You made it. Welcome to Form Studio. The client will be here soon." },
    { speaker: "eli", text: "Maya is your partner on this project. You’ll walk through the concept together." },
    { speaker: "eli", text: "First, grab the green presentation folder from the worktable. Your outline is inside." },
  ],
  3: [
    { speaker: "maya", text: "Hi. Shall we run through it?" },
    { speaker: "maya", text: "You’ll introduce the idea, then I’ll talk about the materials. Show me how you’d start." },
    { speaker: "maya", text: "Yes, go on. I’m listening." },
  ],
  7: [
    { speaker: "maya", text: "The samples haven’t arrived yet. The courier’s due any minute." },
    { speaker: "maya", text: "I need to let them in before the client gets here. Sorry—I should have mentioned it." },
  ],
  8: [
    { speaker: "courier", text: "Morning! A delivery for Form Studio. Where would you like the samples?" },
    { speaker: "maya", text: "Perfect. These are the samples. Thank you! Now, let’s get back to your introduction." },
  ],
};

export default function LessonOne() {
  const [chapter,setChapter] = useState(0);
  const [beat,setBeat] = useState(0);
  const [panelHidden,setPanelHidden] = useState(false);
  const [focus,setFocus] = useState<Focus>("room");
  const [paused,setPaused] = useState(false);
  const [reduced,setReduced] = useState(false);
  const [folder,setFolder] = useState(false);
  const [impression,setImpression] = useState(-1);
  const [alternatives,setAlternatives] = useState<number[]>([]);
  const [question,setQuestion] = useState(-1);
  const [practice,setPractice] = useState<number[]>([-1,-1,-1]);
  const [practiceQuestion,setPracticeQuestion] = useState(-1);
  const [note,setNote] = useState("");
  const [inspection,setInspection] = useState("");
  const panel = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(()=>{ const m=window.matchMedia("(prefers-reduced-motion: reduce)"); const update=()=>setReduced(m.matches);update();m.addEventListener("change",update);return()=>m.removeEventListener("change",update);},[]);
  const select = useCallback((target:Focus)=>{setFocus(target);if(target==="eli")setInspection("Eli is the studio lead. He’s helping the team get ready for the client.");else if(target==="table"){if(chapter===2){setFolder(true);setInspection("Presentation folder collected. Your outline is ready.");}else setInspection("A presentation folder, a laptop, material swatches and a mug.");}else if(target==="door")setInspection(chapter>=8?"A courier has arrived with a box. Maya confirms these are the samples.":"The entrance is closed. You can’t see who, if anyone, is outside.");else if(target==="maya")setInspection(chapter>=3&&chapter<8?"Maya glances toward the entrance between looking back at you.":"Maya is your project partner. She’s preparing the client presentation.");else setInspection("Form Studio. A worktable, a presentation board and an entrance at the back.");},[chapter]);
  function go(next:number){
    setChapter(next);setBeat(0);setPanelHidden(false);setInspection("");
    setFocus(next===1?"eli":next===0||next>=10?"room":next===2?"table":next===8||next===9?"door":"maya");
    setTimeout(()=>{heading.current?.focus({preventScroll:true});if(panel.current)panel.current.scrollTop=0;},60);
  }
  const line = dialogue[chapter]?.[beat];
  const speech: Speech | null = line ? { ...line, final: beat === dialogue[chapter].length - 1, onContinue: () => {
    if(beat < dialogue[chapter].length-1) { const next=beat+1;setBeat(next);setFocus(dialogue[chapter][next].speaker === "eli"?"eli":dialogue[chapter][next].speaker === "courier"?"door":"maya"); }
    else go(chapter+1);
  }} : null;
  function restart(){setFolder(false);setImpression(-1);setAlternatives([]);setQuestion(-1);setPractice([-1,-1,-1]);setPracticeQuestion(-1);setNote("");go(0);}
  function downloadNote(){const text=`THE JANE PROTOCOL — LESSON 01\nSeparate a fact from a story\n\nObserved: Maya looked toward the entrance repeatedly.\nFirst interpretation: ${impressions[impression]??"Not recorded"}\nQuestion: ${questions[question]??"Not recorded"}\nReported: Maya said she was waiting for samples.\nChecked: A courier arrived and Maya identified the samples.\n\nMy field note:\n${note}\n\nNext practice: Collect five observations in your own room. Separate each from an interpretation and check two against something verifiable.\n`;const url=URL.createObjectURL(new Blob([text],{type:"text/plain"}));const a=document.createElement("a");a.href=url;a.download="jane-protocol-lesson-01-field-note.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  const act = chapter<=2?0:chapter<=4?1:chapter<=7?2:chapter<=9?3:4;
  const sceneDescription = chapter>=8?"The studio entrance opens. A courier in a blue jacket arrives carrying a box of samples.":chapter>=3?"Maya stands beside the worktable. She repeatedly turns her head toward the closed entrance, then back toward you.":"A sunlit creative studio with a central worktable, presentation folder and laptop. Eli welcomes you; Maya waits beside the table.";
  return <main className="story-app">
    <header className="story-header"><Link href="/" className="story-brand"><span>✳</span><span>THE JANE<br/>PROTOCOL</span></Link><div className="story-title"><span>THE FIRST IMPRESSION</span><small>A playable story · Lesson 01</small></div><Link href="/#workbook" className="story-exit">Back to workbook <span>↗</span></Link></header>
    <div className="story-layout">
      <section className="world" aria-label="3D studio environment">
        <StudioScene focus={focus} chapter={chapter} paused={paused||reduced} speech={speech} onSelect={select}/>
        <div className="world-top"><div className="location"><span className="location-dot"/><span>FORM STUDIO <small>MONDAY · 09:42</small></span></div><span className="prototype-label">PLAYABLE PROTOTYPE</span></div>

        <div className="world-bottom"><div className="camera-hint">{reduced?"Reduced motion on · camera cuts enabled":"Drag gently to look around · tap a person or object"}</div><div className="scene-controls" aria-label="Camera views">{(Object.keys(cameraNames) as Focus[]).map((f)=><button key={f} onClick={()=>select(f)} aria-pressed={focus===f}><span>{f==="room"?"◈":f==="eli"?"◉":f==="maya"?"◉":f==="table"?"▱":"⌑"}</span>{cameraNames[f]}{f==="table"&&chapter===2&&!folder&&<i/>}</button>)}<button className="pause-scene" aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?"▷ Resume":"Ⅱ Pause"}</button></div></div>
        {inspection&&<div className="inspection" role="status"><span>OBSERVED</span><p>{inspection}</p><button onClick={()=>setInspection("")} aria-label="Dismiss observation">×</button></div>}
      </section>
      <section hidden={!!line || panelHidden} className={`story-panel ${chapter === 0 ? "intro-panel" : ""}`} ref={panel} aria-label="Story dialogue and decisions">
        <div className="story-progress"><span>LESSON 01 / REASONING</span><span>{["Arrival","First impression","The check","New information","Your practice"][act]}</span><div>{[0,1,2,3,4].map(i=><span key={i} className={i<=act?"complete":""}/>)}</div></div>
        <button className="minimize-story" onClick={()=>setPanelHidden(true)} aria-label="Minimize story overlay to explore the room">−</button>
        <div className="story-content">
          {chapter===0&&<><div className="chapter-kicker">BEFORE THE LESSON, LIVE THE MOMENT.</div><h2 ref={heading} tabIndex={-1}>Your first morning<br/>at Form Studio.</h2><p>You’re joining a small design team for a client presentation. You’ll meet your project partner, help prepare, and make a few decisions along the way.</p><div className="brief"><span>YOUR ROLE</span><p>New collaborator. Fresh eyes. One simple job: help the team get ready.</p></div><button className="story-primary" onClick={()=>go(1)}>Step inside <span>→</span></button><div className="experience-meta"><span>5–8 minutes</span><span>No timer</span><span>No game controls to learn</span></div><p className="story-fine">An invented scenario based on Day 01: “Separate a fact from a story.” All characters and 3D assets are original.</p></>}

          {chapter===2&&<><div className="chapter-kicker">A SMALL TASK TO GET YOUR BEARINGS</div><h2 ref={heading} tabIndex={-1}>Pick up your outline.</h2><p>The green folder is on the left side of the worktable. Tap it in the room, or use the button below.</p><div className={`task-card ${folder?"finished":""}`}><span>{folder?"✓":"01"}</span><div><strong>{folder?"Outline collected":"Find the presentation folder"}</strong><p>{folder?"You’ll introduce the concept. Maya will show the materials.":"A quick look at what you’ll be presenting together."}</p></div></div>{!folder?<button className="story-primary" onClick={()=>select("table")}>Pick up the folder <span>↗</span></button>:<button className="story-primary" onClick={()=>go(3)}>Meet Maya <span>→</span></button>}</>}

          {chapter===4&&<><div className="chapter-kicker">YOUR FIRST IMPRESSION · NOT A VERDICT</div><h2 ref={heading} tabIndex={-1}>What crosses your mind?</h2><p>You’ve just met Maya. What is your first explanation for the repeated glances?</p><div className="story-options">{impressions.map((s,i)=><button key={s} aria-pressed={impression===i} onClick={()=>setImpression(i)}><span>{String(i+1).padStart(2,"0")}</span>{s}<b>{impression===i?"●":"○"}</b></button>)}</div><button className="story-primary" disabled={impression<0} onClick={()=>go(5)}>Keep this as a first thought <span>→</span></button><p className="story-fine">We’ll keep your thought, not grade your personality.</p></>}
          {chapter===5&&<><div className="chapter-kicker">LET’S HOLD THE MOMENT OPEN</div><h2 ref={heading} tabIndex={-1}>One fact.<br/>Several possible stories.</h2><div className="evidence-strip"><span>WHAT YOU COULD RECORD</span><p>Maya looked toward the entrance repeatedly.</p></div><p>{impression===2?"You left the cause open. Now explore what could explain the same action.":"Your first explanation is possible. It isn’t the only one."} Keep three possibilities alive before you ask.</p><div className="story-options compact">{explanations.map((s,i)=><button key={s} aria-pressed={alternatives.includes(i)} onClick={()=>setAlternatives(a=>a.includes(i)?a.filter(v=>v!==i):a.length<3?[...a,i]:a)}><span>{alternatives.includes(i)?"✓":"+"}</span>{s}</button>)}</div><div className="choice-count">{alternatives.length} / 3 explanations considered</div><button className="story-primary" disabled={alternatives.length!==3} onClick={()=>go(6)}>Ask instead of assume <span>→</span></button></>}
          {chapter===6&&<><div className="chapter-kicker">YOU’RE BACK IN THE CONVERSATION</div><h2 ref={heading} tabIndex={-1}>What do you say?</h2><p>Choose a question. You can change it after seeing what it assumes.</p><div className="story-options">{questions.map((s,i)=><button key={s} aria-pressed={question===i} onClick={()=>setQuestion(i)}><span>0{i+1}</span>“{s}”<b>{question===i?"●":"○"}</b></button>)}</div>{question>=0&&<div className="question-feedback" role="status">{["This assumes she’s bored and asks her to respond to that accusation. Try wording that starts with the action you saw.","This checks one plausible explanation. It’s reasonable, though it narrows the answer to what you guessed.","This names the visible action and leaves space for a cause you haven’t considered."][question]}</div>}<button className="story-primary" disabled={question<1} onClick={()=>go(7)}>Ask Maya <span>→</span></button>{question===0&&<p className="story-fine">Revise the question to ask without an accusation.</p>}</>}


          {chapter===9&&<><div className="chapter-kicker">THE LESSON INSIDE THE STORY</div><h2 ref={heading} tabIndex={-1}>Separate a fact<br/>from a story.</h2><div className="reasoning-trail"><div><span>01 / OBSERVED</span><p>Repeated glances toward the entrance.</p></div><div><span>02 / YOUR FIRST THOUGHT</span><p>{impressions[impression]}</p></div><div><span>03 / CHECKED</span><p>You asked. A courier arrived. Maya identified the samples.</p></div><div><span>04 / UPDATED</span><p>{impression===1?"Your possibility found support because you checked it—not because it felt convincing.":impression===2?"You kept the cause open, then used new information to understand it.":"The glances didn’t establish boredom. The delivery gave you a better-supported explanation."}</p></div></div><p>This is the first skill: write the action, consider alternatives, ask neutrally, and keep the answer separate from the guess.</p><button className="story-primary" onClick={()=>go(10)}>Try it without the guide <span>→</span></button></>}
          {chapter===10&&<><div className="chapter-kicker">A FRESH SITUATION / YOUR TURN</div><h2 ref={heading} tabIndex={-1}>“The file is attached.”<br/>Except it isn’t.</h2><p>Later, an email arrives from a teammate. It mentions an attachment, but there isn’t one. Separate what you know from what you’ve added.</p><div className="practice-sort">{practiceStatements.map((s,i)=><fieldset key={s}><legend>{s}</legend><div>{["Observation","Interpretation"].map((label,j)=><button key={label} aria-pressed={practice[i]===j} onClick={()=>setPractice(a=>a.map((v,k)=>k===i?j:v))}>{label}</button>)}</div></fieldset>)}</div><button className="story-primary" disabled={practice.includes(-1)} onClick={()=>go(11)}>Choose your next move <span>→</span></button></>}
          {chapter===11&&<><div className="chapter-kicker">CHECK WITHOUT ASSIGNING BLAME</div><h2 ref={heading} tabIndex={-1}>What would you send?</h2><div className="story-options">{["You’ve forgotten the file again. Can you be more careful?","I can’t see an attachment on this email. Where should I look for the file?"].map((s,i)=><button key={s} aria-pressed={practiceQuestion===i} onClick={()=>setPracticeQuestion(i)}>{s}<b>{practiceQuestion===i?"●":"○"}</b></button>)}</div><button className="story-primary" disabled={practiceQuestion<0} onClick={()=>go(12)}>Check my reasoning <span>→</span></button></>}
          {chapter===12&&<><div className="chapter-kicker">PRACTICE DEBRIEF</div><h2 ref={heading} tabIndex={-1}>Keep the gap visible.</h2><div className="practice-review">{practiceStatements.map((s,i)=><div key={s}><span>{practice[i]===(i===0?0:1)?"✓":"↺"}</span><p>{s}<small>{i===0?"Observation: the file is absent from this email.":i===1?"Interpretation: this assigns an attitude you haven’t established.":"Interpretation: a plausible possibility, still waiting for a check."}</small></p></div>)}</div><div className="question-feedback">{practiceQuestion===1?"Your question names the missing attachment and asks where to find the file, without assigning carelessness.":"Your message assumes both forgetfulness and a repeated pattern. Name the missing attachment, then ask where to find the file."}</div><p>No reply has arrived yet. The cause remains unresolved. You don’t need to invent an ending.</p><button className="story-primary" onClick={()=>go(13)}>Write my field note <span>→</span></button></>}
          {chapter===13&&<><div className="chapter-kicker">LESSON 01 / TAKE IT INTO YOUR DAY</div><h2 ref={heading} tabIndex={-1}>A more careful mind.<br/>One check at a time.</h2><label className="reflection-label" htmlFor="reflection">Which word in your first description was actually a judgment?</label><textarea id="reflection" value={note} onChange={e=>setNote(e.target.value)} placeholder="I first thought… What I actually knew was…"/><p className="story-fine">Your note stays on this page until you leave or restart. Download it to keep a copy.</p><button className="story-primary" onClick={downloadNote}>Save my field note <span>↓</span></button><details className="field-drill"><summary>Your real-world drill · 10 minutes <span>+</span></summary><p>Collect five observations in your own room. Write a separate interpretation for each. Check two against something verifiable. Record correct, incorrect or unresolved outcomes.</p><p>Use your own objects and records. Don’t stare at strangers or record private conversations.</p></details><div className="end-actions"><Link href="/lessons/02">Experience Lesson 02 →</Link><Link href="/">Explore the workbook ↗</Link><button onClick={restart}>Replay the story ↺</button></div></>}
        </div>
        <div className="panel-footer"><span>OBSERVE → CONSIDER → ASK → UPDATE</span>{chapter>0&&<button onClick={()=>go(chapter-1)}>← Previous</button>}</div>
      </section>
      {!line && panelHidden && <button className="restore-story" onClick={()=>setPanelHidden(false)}>Continue the story <span>↑</span></button>}
      {line && <div className="story-subtitle" aria-live="polite">{chapter===3&&beat===2?"You begin your introduction. Maya glances toward the entrance, back to you, and toward the entrance again.":chapter===8?"A knock. The entrance opens. A courier arrives with a box.":chapter===1?"Eli welcomes you in. You’re here to help prepare a client presentation.":chapter===7?"You asked a question instead of assigning a motive. Maya answers.":"Maya, your project partner, is ready to rehearse."}</div>}
    </div>
    <div className="story-access"><details><summary>Scene description & accessible controls</summary><p>{sceneDescription}</p><p>Every 3D interaction has an equivalent labelled button. Dialogue is written near the speaking character. Use “Show full line” to skip the text animation. You can pause character animation and use the camera-view buttons instead of dragging.</p></details><span>DAY 01 · ORIGINAL PRACTICE EXTENSION</span></div>
  </main>;
}
