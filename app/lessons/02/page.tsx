"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import "../01/cafe.css";

const Breakfast = dynamic(() => import("./breakfast-scene"), { ssr: false });
const steps = [
  {
    label: "Breakfast",
    title: "Two for breakfast.",
    body: "A friend is coming over for coffee and toast. You hear the doorbell. Take a quick look at the table.",
    prompt: "What catches your eye first?",
    options: [
      "Something on a chair.",
      "Something missing on the table.",
      "It looks ready.",
    ],
  },
  {
    label: "First pass",
    title: "Can you both sit?",
    body: "Forget the plates for a moment. Picture your friend pulling out a chair. Check each seat from one end of the table to the other.",
    prompt: "Which seat needs clearing?",
    options: [
      "The one on the left.",
      "The one on the right.",
      "Both seats are clear.",
    ],
  },
  {
    label: "Second pass",
    title: "What will you need?",
    body: "Now picture pouring coffee and serving toast. Compare the two places, one object at a time.",
    prompt: "What would you bring over?",
    options: ["Another plate.", "Another cup.", "Another napkin."],
  },
  {
    label: "Check your work",
    title: "Take one last look.",
    body: "Follow the breakfast from start to finish. Can you both sit, have toast and drink coffee? Look closely at what you moved and what you added.",
    prompt: "When you’re ready, look away and recall the table.",
    options: ["Hide the table"],
  },
  {
    label: "From memory",
    title: "Picture the table.",
    body: "Think back to the last thing you changed. If you’re unsure, leave the detail open.",
    prompt: "Where did the extra cup go?",
    options: ["By the left plate.", "By the right plate.", "I’m not sure."],
  },
  {
    label: "What you learned",
    title: "Give each look a job.",
    body: "You just scanned a room in deliberate passes. Asking “Can we sit?” drew your attention to the chairs. Asking “Can we both have coffee?” made you compare the cups.",
    prompt: "One last look let you check whether your fixes actually worked.",
    options: ["Try it somewhere else"],
  },
  {
    label: "Your turn",
    title: "A train in ten minutes.",
    body: "You’re leaving home. Your bag is packed and your phone is in your hand. Your ticket is on the phone.",
    prompt: "Which check tells you the most?",
    options: [
      "Check that the phone is in my hand.",
      "Open the ticket and check the date and train.",
      "Count the things in my bag.",
    ],
  },
  {
    label: "Daily practice",
    title: "Try it in your next room.",
    body: "Pick a purpose, like getting ready to study. Spend 20 seconds checking where you’ll sit, 20 checking what you need, then 20 testing one detail. Does the pen actually write?",
    prompt:
      "Step outside and list up to ten details. Go back and mark what you remembered, missed or guessed.",
    options: [],
  },
];
const responses = [
  [
    "You spotted the bag. Now check whether anything else would get in the way.",
    "Hold that thought. Start with where you’ll sit.",
    "A quick glance can feel convincing. Let’s test it.",
  ],
  [
    "You found the bag on the left. It’s out of the way now.",
    "The right chair was clear. The bag was on the left, so we moved it.",
    "The left chair had a bag on it. We’ve cleared it now.",
  ],
  [
    "There were two plates already. Only one person had a cup, so we added another.",
    "Exactly. The second cup is in place.",
    "Each place had a napkin. It was the second cup that was missing. We’ve added it.",
  ],
  [],
  [
    "The left cup was there from the start. Look again at the right place setting.",
    "Right. You remembered where the new cup went.",
    "Leaving a gap is useful. Look again. The new cup went on the right.",
  ],
  [],
  [
    "Having the phone is a start. Opening the ticket tells you whether you can use it for this trip.",
    "You checked the detail that matters for this trip. A ticket for tomorrow would be easy to miss.",
    "A count can look right even with the wrong ticket. Open it and check the train and date.",
  ],
];

export default function LessonTwo() {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const current = steps[step];
  const heading = useRef<HTMLHeadingElement>(null);
  const last = useRef(0);
  useEffect(() => {
    if (last.current === step) return;
    last.current = step;
    heading.current?.focus({ preventScroll: true });
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 16)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [step]);
  const result = responses[step - 1]?.[answers[step - 1]];
  return (
    <main className="cafe">
      <Breakfast step={step} />
      <Link className="cafe-back" href="/#workbook">
        ← Workbook
      </Link>
      <section
        style={
          step === 4
            ? { margin: "auto", width: "min(88%,460px)", paddingBlock: "90px" }
            : undefined
        }
      >
        <div className="cafe-copy" key={step}>
          <small>Lesson 02 &nbsp; / &nbsp; {current.label}</small>
          <h1 tabIndex={-1} ref={heading}>
            {current.title}
          </h1>
          {result && <p>{result}</p>}
          <p>{current.body}</p>
          {current.options.length > 1 ? (
            <h2>{current.prompt}</h2>
          ) : (
            <p>{current.prompt}</p>
          )}
          {current.options.map((text, i) => (
            <button key={text} onClick={() => setAnswers([...answers, i])}>
              {text}
            </button>
          ))}
          {!current.options.length && (
            <nav>
              <button onClick={() => setAnswers([])}>Replay</button>
              <Link href="/lessons/03">Lesson 03 →</Link>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
