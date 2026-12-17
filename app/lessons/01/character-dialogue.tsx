"use client";

import { useEffect, useState } from "react";

export type Speaker = "eli" | "maya" | "courier";
export type Speech = { speaker: Speaker; text: string; onContinue: () => void; final: boolean };
const names = { eli: "Eli", maya: "Maya", courier: "Courier" };

export default function CharacterDialogue({ speech, paused }: { speech: Speech; paused: boolean }) {
  const [visible, setVisible] = useState(0);
  const [instant, setInstant] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) { const timer = setTimeout(() => setInstant(true), 0); return () => clearTimeout(timer); }
    if (paused || instant || visible >= speech.text.length) return;
    const timer = setInterval(() => setVisible(n => Math.min(n + 2, speech.text.length)), 32);
    return () => clearInterval(timer);
  }, [speech.text, paused, instant, visible]);
  const complete = instant || visible >= speech.text.length;
  return <div className="character-dialogue" aria-label={`${names[speech.speaker]} speaking`}>
    <div className="dialogue-speaker"><span className="speaking-bars" data-paused={paused || complete}><i/><i/><i/></span>{names[speech.speaker]}<span>{paused ? "Paused" : complete ? "Your turn" : "Speaking"}</span></div>
    <p aria-hidden="true">{complete ? speech.text : speech.text.slice(0, visible)}<span className="typing-caret" hidden={complete}>▏</span></p>
    <p className="sr-only" role="status">{speech.text}</p>
    <button className="dialogue-next" onClick={() => complete ? speech.onContinue() : setInstant(true)}>{complete ? speech.final ? "Continue the story" : "Continue" : "Show full line"}<span>{complete ? "→" : "···"}</span></button>
  </div>;
}
