"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { lockScreen, timerScreen, paperback } from "./phone";
import "../01/cafe.css";

const Table = dynamic(() => import("../01/cafe-scene"), { ssr: false });

const scenes = [
  {
    label: "At the café",
    title: "One photo before we go.",
    body: "Everyone’s ready to leave. Maya offers to use the phone she’s carrying for a group photo. As she sets it down, you notice something near the right edge.",
    prompt: "What could you point out to someone else?",
    choices: [
      "Maya dropped her phone.",
      "Thin cracks spread from the right edge.",
      "The camera is broken.",
    ],
  },
  {
    label: "A closer look",
    title: "Whose phone is it?",
    body: "You remember Maya carrying a different phone last week. Before you decide what happened, think of another way this one could have ended up here.",
    prompt: "What would you ask her?",
    choices: [
      "“How did you drop it?”",
      "“Is that the phone you usually use?”",
      "“Why haven’t you fixed it?”",
    ],
  },
  {
    label: "The backstory",
    title: "“It’s my brother’s.”",
    body: "Maya says, “Mine’s in for repair. He lent me this one yesterday. It already had those cracks when I picked it up.”",
    prompt: "What’s still unknown?",
    choices: [
      "Who caused the damage.",
      "Whether Maya offered to take a photo.",
      "Which side the cracks are on.",
    ],
  },
  {
    label: "The group photo",
    title: "Everyone wants to be in it.",
    body: "You need a few seconds to get into the shot. The cracks run across part of the screen.",
    prompt: "What’s the most useful next step?",
    choices: [
      "Find out who broke the phone first.",
      "Ask Maya to try setting a ten-second timer.",
      "Take the phone and check her recent photos.",
    ],
  },
  {
    label: "What you learned",
    title: "Read the object first.",
    body: "Maya taps the timer. Ten seconds lights up. That tells you the control responded. The cracks alone couldn’t tell you whether it would work.",
    prompt:
      "You saw a mark, considered another history and checked what mattered. A mark can tell you where to look. It can’t tell you how careful the person holding the object is.",
    choices: ["Try another situation"],
  },
  {
    label: "Your turn",
    title: "A ring on the cover.",
    body: "A friend returns a paperback you lent them. You notice a brown ring on the cover. You bought the book second-hand and can’t remember whether the mark was there before.",
    prompt: "What would you say?",
    choices: [
      "“You spilled coffee on my book.”",
      "“I noticed this ring. Do you remember seeing it when you got the book?”",
      "“It must have been the previous owner.”",
    ],
  },
  {
    label: "Daily practice",
    title: "Three things you own.",
    body: "Pick three belongings today. Include something borrowed, gifted or bought second-hand if you can.",
    prompt:
      "For each one, name a visible mark and imagine two ways it could have got there. What would you check before acting? For a worn backpack strap, you could inspect the stitching before loading it.",
    choices: [],
  },
];

const feedback = [
  [
    "A drop could explain the cracks. You didn’t see one happen, and you don’t yet know whose phone this is.",
    "That’s a detail you can show someone. The cause is still open.",
    "The marks are on the front. You haven’t tested the camera.",
  ],
  [
    "Your question assumed Maya dropped it. Her answer gives you a different starting point.",
    "You asked about the phone’s history without blaming anyone.",
    "That assumes the repair was Maya’s decision to make.",
  ],
  [
    "Exactly. Maya says the damage was already there. That still leaves its cause open.",
    "You heard Maya offer. What you didn’t hear was who made the cracks.",
    "You can see the right edge. You still don’t know who caused the damage.",
  ],
  [
    "Knowing who caused the damage wouldn’t help everyone get in the picture. Maya tries the timer instead.",
    "You asked Maya to check the exact feature the group needs.",
    "Her photos are private. Leave the phone with Maya and ask her to try the timer.",
  ],
  [],
  [
    "The ring doesn’t identify the drink or who left it. Start with what you see and ask when your friend first noticed it.",
    "You asked about the timing without assigning blame. If neither of you remembers, the cause can stay open.",
    "The previous owner is one possibility. You’d need an earlier photo or another reliable record to know when the mark appeared.",
  ],
];

export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [inspect, setInspect] = useState(false);
  const step = answers.length;
  const scene = scenes[step];
  const response = feedback[step - 1]?.[answers[step - 1]];
  const heading = useRef<HTMLHeadingElement>(null);
  const last = useRef(0);
  useEffect(() => {
    if (last.current === step) return;
    last.current = step;
    heading.current?.focus({ preventScroll: true });
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 16)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [step]);
  return (
    <main className="cafe">
      <Table
        cover={paperback}
        showBook={step >= 5}
        paint={step === 4 ? timerScreen : lockScreen}
        closeUp={inspect || step === 1 || step === 4}
      />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div key={step} className="cafe-copy">
          <small>Lesson 04 &nbsp; / &nbsp; {scene.label}</small>
          <h1 ref={heading} tabIndex={-1}>
            {scene.title}
          </h1>
          {response && <p>{response}</p>}
          <p>{scene.body}</p>
          {step === 0 && (
            <>
              <button
                aria-pressed={inspect}
                onClick={() => setInspect(!inspect)}
              >
                {inspect ? "Step back" : "Look closer"}
              </button>
              {inspect && (
                <p>
                  Fine lines branch out from a point on the right side of the
                  glass.
                </p>
              )}
            </>
          )}
          {scene.choices.length > 1 ? (
            <h2>{scene.prompt}</h2>
          ) : (
            <p>{scene.prompt}</p>
          )}
          {scene.choices.map((text, i) => (
            <button
              key={text}
              onClick={() => {
                setInspect(false);
                setAnswers([...answers, i]);
              }}
            >
              {text}
            </button>
          ))}
          {!scene.choices.length && (
            <nav>
              <button onClick={() => setAnswers([])}>Replay</button>
              <Link href="/lessons/05">Lesson 05 →</Link>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
