"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { drawCafe, drawWalk, walks } from "./walk-map";
import "../01/cafe.css";

const Table = dynamic(() => import("../01/cafe-scene"), { ssr: false });
const stages = [
  {
    label: "The morning walk",
    title: "Your usual shortcut.",
    body: "You walk from home to the café before work. Three mornings in a row, you leave around eight and cross the same footbridge.",
    prompt: "What would you call a typical walk so far?",
    options: [
      "Exactly 12 minutes.",
      "Around 12 to 13 minutes.",
      "Whatever time most people take.",
    ],
  },
  {
    label: "Thursday",
    title: "Twenty-four minutes.",
    body: "You left home at eight again. Sitting down with your coffee, you notice today’s walk took almost twice as long.",
    prompt: "What changed for sure?",
    options: [
      "I walked more slowly.",
      "I spent longer getting here.",
      "I’m getting out of shape.",
    ],
  },
  {
    label: "Check the route",
    title: "Same walk?",
    body: "Monday’s route was 1.2 km across the footbridge. Today the bridge was closed. You followed the river to the next crossing, covering 2.4 km.",
    prompt:
      "Monday took 12 minutes. Today took 24. How did your average pace compare?",
    options: ["Slower today.", "About the same.", "Faster today."],
  },
  {
    label: "What you learned",
    title: "What counts as usual?",
    body: "Those three mornings gave you a baseline, a pattern you actually observed under similar conditions. It tells you what’s usual for that shortcut.",
    prompt:
      "The longer time was worth noticing. Checking the distance changed what it meant. Next time, ask yourself what else changed before deciding why.",
    options: ["Try it with a friend"],
  },
  {
    label: "Your turn",
    title: "“She’s quiet today.”",
    body: "At your weekly coffee together, Maya usually tells you about her week. Today six friends join you. There’s music playing and Maya barely speaks.",
    prompt: "What’s a fair comparison?",
    options: [
      "How much everyone else is talking.",
      "How Maya usually acts when it’s just us.",
      "How Maya acts in similar noisy groups.",
    ],
  },
  {
    label: "Check in",
    title: "What would you say?",
    body: "This is your first time together in a group this large. You notice Maya leaning closer whenever someone speaks.",
    prompt: "Choose a way to check in.",
    options: [
      "“Are you upset with me?”",
      "“It’s loud here. How’s this spot for you?”",
      "“Why are you being so quiet?”",
    ],
  },
  {
    label: "Daily practice",
    title: "Try it for five days.",
    body: "Pick a routine of your own, like getting ready in the morning. Each day, jot down how long it took and one thing about the situation.",
    prompt:
      "If Friday takes longer, compare it with a similar morning. Did you start later, pack a lunch or have an extra stop? If you can’t tell, leave the reason open.",
    options: [],
  },
];
const feedback = [
  [
    "Tuesday took 13 minutes. A range leaves room for that small variation.",
    "That range fits all three mornings on the same route.",
    "Your own three walks give you a more useful comparison here.",
  ],
  [
    "A longer trip could mean a slower pace. You need the distance to tell.",
    "Yes. The time changed. Your pace is still an open question.",
    "One longer trip tells you very little about your fitness.",
  ],
  [
    "The distance doubled too. Both walks took 10 minutes per kilometre.",
    "Exactly. Both walks took 10 minutes per kilometre. You walked twice as far.",
    "You covered more ground, but it took twice as long. Both walks took 10 minutes per kilometre.",
  ],
  [],
  [
    "The others have their own habits. You don’t yet know what’s typical for Maya in this setting.",
    "You know Maya well over coffee. A noisy group gives her different chances to speak.",
    "Yes. Similar gatherings would give you a useful comparison, if you had one.",
  ],
  [
    "That question puts a worry about your friendship into the conversation. Maya says, “I can barely hear you. Can we move?”",
    "Maya says, “I can barely hear you. Can we move?” Asking about the setting gave her room to tell you what she needed.",
    "That puts Maya on the spot. She says, “I can barely hear you. Can we move?” Next time, try asking how the spot works for her.",
  ],
];

export default function LessonThree() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [usual, setUsual] = useState(false);
  const step = answers.length,
    stage = stages[step];
  const heading = useRef<HTMLHeadingElement>(null);
  const last = useRef(0);
  useEffect(() => {
    if (last.current === step) return;
    last.current = step;
    heading.current?.focus({ preventScroll: true });
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 16)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [step]);
  const paint = useCallback(
    (ctx: CanvasRenderingContext2D) =>
      step >= 4
        ? drawCafe(ctx, step === 6)
        : drawWalk(
            ctx,
            step === 0 ? 3 : 4,
            step < 2 ? null : usual ? "usual" : "detour",
          ),
    [step, usual],
  );
  const result = feedback[step - 1]?.[answers[step - 1]];
  return (
    <main className="cafe">
      <Table paint={paint} closeUp={step >= 1 && step <= 3} />
      <Link className="cafe-back" href="/#workbook">
        ← Workbook
      </Link>
      <section>
        <div key={step} className="cafe-copy">
          <small>Lesson 03 &nbsp; / &nbsp; {stage.label}</small>
          <h1 ref={heading} tabIndex={-1}>
            {stage.title}
          </h1>
          {result && <p>{result}</p>}
          <p>{stage.body}</p>
          {step === 0 && (
            <p>
              {walks
                .slice(0, 3)
                .map((w) => w.day + " " + w.minutes + " min")
                .join(" · ")}
            </p>
          )}
          {step === 2 && (
            <button onClick={() => setUsual(!usual)}>
              {usual ? "Show Thursday’s detour" : "Show Monday’s shortcut"}
            </button>
          )}
          {stage.options.length > 1 ? (
            <h2>{stage.prompt}</h2>
          ) : (
            <p>{stage.prompt}</p>
          )}
          {stage.options.map((text, i) => (
            <button
              key={text}
              onClick={() => {
                setUsual(false);
                setAnswers([...answers, i]);
              }}
            >
              {text}
            </button>
          ))}
          {!stage.options.length && (
            <nav>
              <button onClick={() => setAnswers([])}>Replay</button>
              <Link href="/lessons/04">Lesson 04 →</Link>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
