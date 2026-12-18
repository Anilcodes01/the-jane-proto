"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { questions, replies, dev, screen, notes } from "./sources";
import "../01/cafe.css";

const Table = dynamic(() => import("../01/cafe-scene"), { ssr: false });
const scenes = [
  {
    title: "“No water tomorrow!”",
    body: "You live in Block A at Oak Court. Over breakfast, you see Meera’s message in the residents’ chat. She says the water will be off in every block.",
    prompt: "Before changing your plans, what do you ask?",
    choices: questions,
  },
  {
    title: "Follow the claim.",
    body: "Meera often shares useful updates. This time she’s passing on something she heard.",
    prompt: "What would you ask Dev?",
    choices: [
      "“What did you see or hear yourself?”",
      "“Why did you scare everyone?”",
      "“So it’s definitely all three blocks?”",
    ],
  },
  {
    title: "What did Dev see?",
    body: "Which part of his message is a direct observation?",
    choices: [
      "The water will be shut off.",
      "A plumber was at the gate.",
      "Every block will be affected.",
    ],
  },
  {
    title: "One source, many voices.",
    body: "Two neighbours forward the same message. The maintenance office has a noticeboard in the building app.",
    prompt: "Which check would tell you whether Block A is affected?",
    choices: [
      "Count how many people shared the message.",
      "Ask Meera how certain she feels.",
      "Read tomorrow’s maintenance notice.",
    ],
  },
  {
    title: "Block B only.",
    body: "The maintenance office lists a water shutoff tomorrow from 10 am to noon in Block B. No work is scheduled in A or C.",
    prompt: "What would you send to the group?",
    choices: [
      "“Meera made it up.”",
      "“The office notice says Block B only, 10 to noon. Here’s the notice.”",
      "“There’s no water shutoff tomorrow.”",
    ],
  },
  {
    title: "Distinguish knowing from hearing.",
    body: "Dev saw a plumber. He guessed what the visit meant. Meera repeated the guess. By the time it reached you, it sounded like an announcement.",
    prompt:
      "Keep the claim separate from the person sharing it. Ask how they know, then look for the source that can answer your actual question.",
    choices: ["Try it without a notice"],
  },
  {
    title: "“The last bus is cancelled.”",
    body: "A friend forwards a cropped screenshot. There’s no date or route number. The operator’s updates page won’t load, and nobody at the stop has heard an announcement.",
    prompt: "What can you tell the person travelling with you?",
    choices: [
      "“It’s cancelled. Someone sent proof.”",
      "“It’s definitely running. There’s no announcement.”",
      "“I heard it might be cancelled. I can’t confirm it yet. Let’s check another way home too.”",
    ],
  },
  {
    title: "Trace one claim today.",
    body: "Pick three everyday claims you came across today. For each, ask whether you saw it yourself, heard it from someone, inferred it or simply don’t know its origin.",
    prompt:
      "Check one against an original source, like a shop’s own opening hours. If the source is private or unavailable, leave it unconfirmed. What changed between the first version and the one you could verify?",
    choices: [],
  },
];
const feedback = [
  [
    "You asked about confidence. Meera also gave you something more useful, the source.",
    "You found the next person to ask without putting Meera on the defensive.",
    "Three people heard one account. They don’t give you three independent checks.",
  ],
  [
    "You let Dev separate what he saw from what he expected.",
    "That puts Dev on the defensive. His own account gives you a better place to start.",
    "Your wording suggests an answer. Listen for which part Dev actually witnessed.",
  ],
  [
    "The shutoff was Dev’s prediction. He saw a plumber at the gate.",
    "Exactly. The plumber was visible. The scope of the work was still a guess.",
    "Dev saw a plumber. He couldn’t tell which blocks the work would affect.",
  ],
  [
    "Every forward traces back to Dev. You open the office notice to check the scope.",
    "Meera’s confidence can’t identify the affected block. You check the office notice.",
    "The office schedules the work. Its notice gives you the relevant details.",
  ],
  [
    "Meera passed along what she heard. You have no evidence that she invented it.",
    "You gave neighbours the exact scope and a way to check for themselves.",
    "That would leave Block B unprepared. The notice narrows the claim.",
  ],
  [],
  [
    "A screenshot without a date or route can’t confirm this bus was cancelled.",
    "A missing announcement leaves the bus status open.",
    "You kept the uncertainty clear and made room for a backup plan.",
  ],
];
export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [review, setReview] = useState(false);
  const step = answers.length,
    scene = scenes[step];
  const opening = answers[0] ?? 0;
  const view = review ? 3 : step;
  const paint = useCallback(
    (ctx: CanvasRenderingContext2D) => screen(ctx, view, opening),
    [view, opening],
  );
  const complete = step >= 5;
  const cover = useCallback(
    (ctx: CanvasRenderingContext2D) => notes(ctx, complete),
    [complete],
  );
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!step) return;
    heading.current?.focus({ preventScroll: true });
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 16)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [step]);
  const response = feedback[step - 1]?.[answers[step - 1]];
  return (
    <main className="cafe">
      <Table
        paint={paint}
        cover={cover}
        closeUp={step > 0 && !complete}
        showBook={complete}
      />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div key={step} className="cafe-copy">
          <small>
            Lesson 18 &nbsp; / &nbsp;{" "}
            {step < 5
              ? "The residents’ chat"
              : step === 5
                ? "What you learned"
                : step === 6
                  ? "Your turn"
                  : "Daily practice"}
          </small>
          <h1 ref={heading} tabIndex={-1}>
            {scene.title}
          </h1>
          {step === 1 && <p>Meera · “{replies[opening]}”</p>}
          {step === 2 && <p>Dev · “{dev}”</p>}
          {response && <p>{response}</p>}
          <p>{scene.body}</p>
          {step === 4 && (
            <button onClick={() => setReview(!review)}>
              {review
                ? "Return to the notice"
                : "Compare with the original chat"}
            </button>
          )}
          {scene.prompt &&
            (scene.choices.length > 1 ? (
              <h2>{scene.prompt}</h2>
            ) : (
              <p>{scene.prompt}</p>
            ))}
          {scene.choices.map((text, i) => (
            <button
              key={text}
              onClick={() => {
                setReview(false);
                setAnswers([...answers, i]);
              }}
            >
              {text}
            </button>
          ))}
          {!scene.choices.length && (
            <nav>
              <button onClick={() => setAnswers([])}>Replay</button>
              <Link href="/lessons/19">Lesson 19 →</Link>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
