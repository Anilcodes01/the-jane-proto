"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import "../01/cafe.css";

const Hallway = dynamic(() => import("./hallway"), { ssr: false });

const scenes = [
  {
    label: "By the door",
    title: "Just as you’re leaving.",
    body: "You reach for your house key. Every evening you put it in the green tray. Last night you remember hearing it land there.",
    prompt: "There’s mail in the tray. No key in sight. What do you know?",
    options: [
      "Someone moved it.",
      "I can’t see it from here.",
      "I must have left it outside.",
    ],
  },
  {
    label: "The first look",
    title: "Where would you look?",
    body: "You dropped the post here after coming home. Your key has a red leather tag, small enough to fit under an envelope.",
    prompt: "Choose where to search first.",
    options: [
      "Look along the rim of the tray.",
      "Move the envelope.",
      "Check the rest of the tabletop.",
    ],
  },
  {
    label: "The search",
    title: "One spot left.",
    body: "The envelope still covers the middle of the tray. If the key were underneath, could your first look have found it?",
    prompt: "",
    options: ["Move the envelope"],
  },
  {
    label: "Under the mail",
    title: "There’s the red tag.",
    body: "Your key was in its usual place all along. Think back to the moment before you moved the envelope.",
    prompt: "What made that first look unreliable?",
    options: [
      "I didn’t know where to expect the key.",
      "I couldn’t see the whole place I expected it to be.",
      "I didn’t look for long enough.",
    ],
  },
  {
    label: "What you learned",
    title: "When does absence matter?",
    body: "You had a good reason to expect the key in the tray. You also needed a clear view of the spot where it could be.",
    prompt:
      "If you’d emptied the tray and still found nothing, you could rule out the tray. You’d still have to find out where the key went.",
    options: ["Try another situation"],
  },
  {
    label: "Your turn",
    title: "Movie night.",
    body: "Your friend booked two cinema tickets. The cinema says it sends a confirmation to the address used at checkout. You search your inbox and find nothing.",
    prompt: "What would you check first?",
    options: [
      "Whether my friend actually booked.",
      "Which email address was used.",
      "My inbox again, more slowly.",
    ],
  },
  {
    label: "A better question",
    title: "“I used my email.”",
    body: "Your friend checks their inbox and spam folder. They can’t find the message either.",
    prompt: "What would you suggest?",
    options: [
      "Buy two more tickets.",
      "Ask them to check the booking in their cinema account.",
      "Assume the cinema cancelled.",
    ],
  },
  {
    label: "Daily practice",
    title: "Before you call it missing.",
    body: "Your friend opens the app. Both tickets are there. The missing email was a reason to check the booking.",
    prompt:
      "Before your next trip out, pick three essentials. For each, say where you expect it and why. Check the whole spot, including hidden pockets. If one turns up elsewhere, note what your first search missed.",
    options: [],
  },
];
const feedback = [
  [
    "You haven’t seen anyone move it. First check what’s hidden.",
    "Exactly. You’ve described the limits of your view.",
    "You remember the sound of the key landing here. Start with that clue.",
  ],
  [
    "The rim is clear.",
    "Moving the mail gave you a clear view of the tray.",
    "The tabletop outside the tray is clear.",
  ],
  [],
  [
    "Your routine and last night’s memory gave you a good place to start.",
    "Exactly. The envelope blocked the very spot you needed to see.",
    "You could have stared for a minute and still missed what was underneath.",
  ],
  [],
  [
    "A missing message in your inbox tells you little until you know where it was sent.",
    "That question led you to the right inbox.",
    "Even a careful search won’t find an email sent to someone else.",
  ],
  [
    "Booking again could leave you with four seats. Check the original order first.",
    "You chose a second way to verify the booking.",
    "The missing email doesn’t establish a cancellation.",
  ],
];

export default function Experience() {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const last = useRef(0);
  useEffect(() => {
    if (last.current === step) return;
    last.current = step;
    heading.current?.focus({ preventScroll: true });
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 16)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [step]);
  function choose(index: number) {
    setAnswer(feedback[step]?.[index] ?? "");
    setStep(step === 1 && index === 1 ? 3 : step + 1);
  }
  const scene = scenes[step];
  return (
    <main className="cafe">
      <Hallway
        revealed={step >= 3}
        inspect={step >= 1 && step <= 3}
        onMove={
          step === 1
            ? () => choose(1)
            : step === 2
              ? () => choose(0)
              : undefined
        }
      />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div className="cafe-copy" key={step}>
          <small>Lesson 05 &nbsp; / &nbsp; {scene.label}</small>
          <h1 ref={heading} tabIndex={-1}>
            {scene.title}
          </h1>
          {answer && <p>{answer}</p>}
          <p>{scene.body}</p>
          {scene.options.length > 1 ? (
            <h2>{scene.prompt}</h2>
          ) : (
            scene.prompt && <p>{scene.prompt}</p>
          )}
          {scene.options.map((text, index) => (
            <button key={text} onClick={() => choose(index)}>
              {text}
            </button>
          ))}
          {!scene.options.length && (
            <nav>
              <button
                onClick={() => {
                  setStep(0);
                  setAnswer("");
                }}
              >
                Replay
              </button>
              <Link href="/lessons/06">Lesson 06 →</Link>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
