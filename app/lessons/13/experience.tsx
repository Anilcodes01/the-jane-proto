"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import "../01/cafe.css";

const Stage = dynamic(() => import("./stage"), { ssr: false });
const scenes = [
  {
    title: "One song to go.",
    body: "It’s Leena’s first open mic. You’re waiting in the wings together. She puts down her guitar and says, “I’m not sure about tonight.”",
    prompt: "How do you start?",
    options: [
      "“You’re nervous, aren’t you?”",
      "“What would help right now?”",
      "“Is it the crowd? The song? Want me to call the host?”",
    ],
  },
  {
    title: "“I think I’d like…”",
    body: "Leena trails off. The last singer is still on stage.",
    prompt: "What do you do with the gap?",
    options: [
      "“You’ll be fine. Just get out there.”",
      "“I’ll tell the host you’re skipping.”",
      "Give her a moment to finish.",
    ],
  },
  {
    title: "“Could you sit up front?”",
    body: "“I still want to sing. It’d help to see a familiar face.”",
    prompt: "What do you say?",
    options: [
      "“Of course. I’ll grab that front seat.”",
      "“What’s really bothering you?”",
      "Stay silent until she explains more.",
    ],
  },
  {
    title: "“That’s all I need.”",
    body: "You take a seat in the front row. Leena catches your eye from the wings and smiles. The host calls her name.",
    prompt: "What did you learn from the pause itself?",
    options: [
      "She was afraid of the crowd.",
      "She wanted to cancel.",
      "Only that she paused. Her words told me what she wanted.",
    ],
  },
  {
    title: "Use silence without pressure.",
    body: "A short pause lets someone finish, rethink an answer or stop. What matters is whether you’re comfortable accepting any of those outcomes.",
    prompt:
      "Ask one clear question. Give it a little room. If the person seems uncomfortable, offer more time or let the subject go.",
    options: ["Try a different conversation"],
  },
  {
    title: "On the walk home.",
    body: "Your brother mentions that his first day at a new job was “a lot.” You ask how it went. He takes a breath, then says, “Can we talk another time?”",
    prompt: "How would you respond?",
    options: [
      "“Sure. I’m here when you feel like it.”",
      "Keep looking at him and wait.",
      "“Just tell me what went wrong.”",
    ],
  },
  {
    title: "Try three natural pauses.",
    body: "In one ordinary conversation today, let three gaps last about three seconds when they arise naturally. Keep your posture relaxed. If the other person starts talking, listen.",
    prompt:
      "Afterwards, notice what happened. Did they add something, take time to think or leave it there? Ask yourself whether you were giving them time or waiting for a particular answer.",
    options: [],
  },
];
const feedback = [
  [
    "You’ve suggested nerves. Leena starts to tell you what she needs in her own words.",
    "One clear question gives Leena room to choose her answer.",
    "Three questions give her a lot to sort through. You slow down and ask what would help.",
  ],
  [
    "Your reassurance cuts in. Leena says, “Hang on, let me finish.” You give her the floor.",
    "“Wait, don’t cancel!” You stop and let her finish the thought.",
    "In the space you left, Leena finished her request.",
  ],
  [
    "You accepted a simple request without asking her to justify it.",
    "Leena shakes her head. She’s already told you what would help.",
    "The silence starts to feel like a demand. Leena repeats her request, and you let it rest.",
  ],
  [
    "The crowd was your explanation. Her pause couldn’t confirm it.",
    "She wanted a familiar face in the audience. A pause alone couldn’t tell you that.",
    "Exactly. You learned what she needed by hearing the rest of her sentence.",
  ],
  [],
  [
    "You accepted his answer. This time, giving him room meant ending the conversation.",
    "He already asked to stop. Waiting for more can feel like pressure. Try “Of course, another time.”",
    "He hasn’t said anything went wrong. Accept his request and let him choose when to return to it.",
  ],
];
export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [waiting, setWaiting] = useState(false);
  const step = answers.length,
    scene = scenes[step];
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!waiting) return;
    const timer = window.setTimeout(() => {
      setWaiting(false);
      setAnswers((previous) => [...previous, 2]);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [waiting]);
  useEffect(() => {
    if (!step) return;
    heading.current?.focus({ preventScroll: true });
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 16)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [step]);
  const reply = feedback[step - 1]?.[answers[step - 1]];
  return (
    <main className="cafe">
      <Stage performing={step >= 3 && step < 5} quiet={waiting || step >= 5} />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div className="cafe-copy" key={step}>
          <small>
            Lesson 13 &nbsp; / &nbsp;{" "}
            {step < 4
              ? "Open mic night"
              : step === 4
                ? "What you learned"
                : step === 5
                  ? "Your turn"
                  : "Daily practice"}
          </small>
          <h1 ref={heading} tabIndex={-1}>
            {scene.title}
          </h1>
          {waiting ? (
            <p role="status">You give Leena a moment.</p>
          ) : (
            <>
              {reply && <p>{reply}</p>}
              <p>{scene.body}</p>
              {scene.options.length > 1 ? (
                <h2>{scene.prompt}</h2>
              ) : (
                <p>{scene.prompt}</p>
              )}
              {scene.options.map((text, i) => (
                <button
                  key={text}
                  onClick={() =>
                    step === 1 && i === 2
                      ? setWaiting(true)
                      : setAnswers([...answers, i])
                  }
                >
                  {text}
                </button>
              ))}
              {!scene.options.length && (
                <nav>
                  <button onClick={() => setAnswers([])}>Replay</button>
                  <Link href="/lessons/14">Lesson 14 →</Link>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}
