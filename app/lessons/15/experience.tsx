"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { receipt, timeline } from "./order";
import "../01/cafe.css";
const Table = dynamic(() => import("../01/cafe-scene"), { ssr: false });
const scenes = [
  {
    title: "Dinner’s still not here.",
    body: "It’s 8:10. You and Ravi have been waiting for pizza. His phone says “Ready.” He says, “They forgot to send it.”",
    prompt: "Where would you start?",
    options: [
      "“When did the driver leave?”",
      "“What’s the last step we both remember?”",
      "“Why did they forget?”",
    ],
  },
  {
    title: "“We picked delivery.”",
    body: "You both remember selecting delivery and adding two pizzas. Ravi finished the order while you set the table.",
    prompt: "What do you ask him?",
    options: [
      "“You kept delivery selected, right?”",
      "“Exactly what minute did you pay?”",
      "“What did you do after adding the pizzas?”",
    ],
  },
  {
    title: "A different branch.",
    body: "Ravi remembers switching to Market Road for a shorter wait. “I paid and got order number 42. I figured it was still delivery.”",
    prompt: "Which part needs checking?",
    options: [
      "Whether the final order was for delivery.",
      "Whether Ravi wanted pizza.",
      "Whether you set the table.",
    ],
  },
  {
    title: "Open the receipt.",
    body: "Ravi opens the details for order 42. Under order type, it says “Pickup · Market Road counter.”",
    prompt: "What can you say now?",
    options: [
      "The app switched the setting automatically.",
      "Ravi must have tapped pickup.",
      "The order is for pickup. How that happened is unclear.",
    ],
  },
  {
    title: "One gap remains.",
    body: "Ravi calls the counter and confirms the pizzas are waiting there. You arrange to collect them.",
    prompt:
      "Ravi said, “I figured it was still delivery.” How would you label that thought at the time?",
    options: [
      "Known — he checked it.",
      "Inferred — he expected it to carry over.",
      "Uncertain — he had no idea what to expect.",
    ],
  },
  {
    title: "Ask what happened next.",
    body: "“They forgot to send it” compressed several events into one explanation. Asking about the next step brought the branch change to light. The receipt settled what to do next.",
    prompt:
      "You can solve the practical problem and still leave a gap in the story. You don’t need a culprit or an exact timestamp.",
    options: ["Try another situation"],
  },
  {
    title: "“The printer lost my essay.”",
    body: "Your sister remembers opening her essay, pressing Print and walking to the library printer. No pages came out.",
    prompt: "Which question would help rebuild the sequence?",
    options: [
      "“Why did you break it?”",
      "“What appeared after you pressed Print?”",
      "“Was it exactly noon?”",
    ],
  },
  {
    title: "“It asked me to sign in.”",
    body: "She remembers seeing a sign-in screen but can’t recall what happened next.",
    prompt: "What would you check together?",
    options: [
      "Ask her to check her print queue for the job.",
      "Assume the printer ran out of paper.",
      "Decide she skipped sign-in.",
    ],
  },
  {
    title: "Your six-step replay.",
    body: "Her queue shows the essay waiting for release. She can release it now. What happened at sign-in is still uncertain.",
    prompt:
      "Pick a small mishap of your own. Write six steps and mark each known, inferred or uncertain. Use one of your own records to check the gap that matters most. Leave the others open.",
    options: [],
  },
];
const feedback = [
  [
    "That assumes a driver took the order. Go back to the last step you both saw.",
    "A shared memory gives you a place to start.",
    "That question already assumes a mistake. Start with what you both saw.",
  ],
  [
    "Your question suggests an answer. Ravi thinks back through the steps instead.",
    "He didn’t check the clock. The order of events is more useful here.",
    "That leaves room for a step you didn’t see.",
  ],
  [
    "Exactly. Ravi said “I figured.” That’s where memory gave way to a guess.",
    "His appetite won’t tell you which service he ordered.",
    "The table is ready. The important gap is what the order actually requested.",
  ],
  [
    "The receipt shows the outcome. It doesn’t show whether the app changed anything.",
    "You didn’t see the final tap. The receipt can’t tell you who changed the setting.",
    "You kept the confirmed detail separate from the unanswered question.",
  ],
  [
    "He remembered the first selection. He inferred it carried over.",
    "Exactly. His expectation filled a gap in the sequence.",
    "Ravi did have an expectation. He inferred delivery would carry over. Whether he checked is uncertain.",
  ],
  [],
  [
    "That assumes she caused the problem. She talks you through the screen she saw.",
    "You’ve found a step between pressing Print and collecting the pages.",
    "She didn’t check the time. She remembers the screen, though.",
  ],
  [
    "The queue gives her a record she can check.",
    "The empty tray doesn’t tell you whether the job reached the printer.",
    "A missing memory leaves a gap. Her queue gives you something to verify.",
  ],
];
export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length,
    scene = scenes[step];
  const view = step < 3 ? 0 : 3;
  const paint = useCallback(
    (ctx: CanvasRenderingContext2D) => receipt(ctx, view),
    [view],
  );
  const cover = useCallback(
    (ctx: CanvasRenderingContext2D) => timeline(ctx, step),
    [step],
  );
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!step) return;
    heading.current?.focus({ preventScroll: true });
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 16)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [step]);
  const reply = feedback[step - 1]?.[answers[step - 1]];
  return (
    <main className="cafe">
      <Table
        paint={paint}
        cover={cover}
        closeUp={step === 3}
        showBook={step >= 4}
      />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div key={step} className="cafe-copy">
          <small>
            Lesson 15 &nbsp; / &nbsp;{" "}
            {step < 5
              ? "Pizza night"
              : step === 5
                ? "What you learned"
                : step < 8
                  ? "Your turn"
                  : "Daily practice"}
          </small>
          <h1 ref={heading} tabIndex={-1}>
            {scene.title}
          </h1>
          {reply && <p>{reply}</p>}
          <p>{scene.body}</p>
          {scene.options.length > 1 ? (
            <h2>{scene.prompt}</h2>
          ) : (
            <p>{scene.prompt}</p>
          )}
          {scene.options.map((text, i) => (
            <button key={text} onClick={() => setAnswers([...answers, i])}>
              {text}
            </button>
          ))}
          {!scene.options.length && (
            <nav>
              <button onClick={() => setAnswers([])}>Replay</button>
              <Link href="/lessons/16">Lesson 16 →</Link>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
