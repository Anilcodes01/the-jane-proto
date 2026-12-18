"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import "../01/cafe.css";

const LivingRoom = dynamic(() => import("./living-room"), { ssr: false });
const scenes = [
  {
    label: "Movie night",
    title: "“Meet me at…”",
    body: "You’re watching a film with a friend. You pause at the moment the detective names a time. Your friend caught it. You missed the end of the subtitle.",
    prompt: "What can you tell from your seat?",
    choices: [
      "The subtitle ends after “at.”",
      "I can’t see the whole line.",
      "My friend must have guessed.",
    ],
  },
  {
    label: "Your seat",
    title: "Keep the film paused.",
    body: "The vase sits between you and the screen. If you could change just one thing to check what it hides, what would you do?",
    prompt: "",
    choices: [
      "Walk over to my friend’s seat.",
      "Study the same spot for longer.",
      "Guess from the previous scene.",
    ],
  },
  {
    label: "The other seat",
    title: "Same frame. New angle.",
    body: "Compare both seats. Nothing in the room has moved except you.",
    prompt: "What time does the subtitle give?",
    choices: ["Five.", "Six.", "Seven."],
  },
  {
    label: "Check the source",
    title: "“Meet me at six.”",
    body: "You check the film’s transcript. The detective’s line reads “Meet me at six.” It matches the full subtitle.",
    prompt: "What changed when you moved?",
    choices: [
      "The film supplied a new clue.",
      "The vase no longer covered the last word.",
      "The subtitle got longer.",
    ],
  },
  {
    label: "What you learned",
    title: "Change your vantage point.",
    body: "From your seat, you could see what blocked the screen. From your friend’s seat, you could read the time. Comparing the two showed why you saw different things.",
    prompt:
      "When something seems wrong, name what your view leaves out. Change one thing, compare the views, then check the new detail against the original.",
    choices: ["Try it with a calendar"],
  },
  {
    label: "Your turn",
    title: "Is Friday free?",
    body: "You’re arranging dinner. Friday’s square in your calendar shows two daytime events and a small “+2 more.” A friend suggests seven.",
    prompt: "What would you check before replying?",
    choices: [
      "The size of Friday’s square.",
      "Friday’s full agenda.",
      "Whether last Friday was free.",
    ],
  },
  {
    label: "Friday’s agenda",
    title: "An evening booking.",
    body: "The full list shows “Guitar lesson · 6:30 pm.” You remember asking to move it, but there’s no end time in the list.",
    prompt: "How would you verify the clash?",
    choices: [
      "Check the latest lesson confirmation.",
      "Assume the lesson lasts an hour.",
      "Decline dinner immediately.",
    ],
  },
  {
    label: "Daily practice",
    title: "Two views, one check.",
    body: "Your teacher’s latest message confirms the lesson moved to Saturday. You update the old entry. Friday dinner is back on.",
    prompt:
      "Today, open your own calendar in month view and then as a list. Find one detail easier to see in each. Check a time against the original invitation before making plans.",
    choices: [],
  },
];
const feedback = [
  [
    "You can see where the vase begins. You can’t yet see where the line ends.",
    "Exactly. You’ve identified the limit of your view.",
    "Your friend has a different seat. Try their view before deciding how they knew.",
  ],
  [
    "You slide across the sofa. Watch the right end of the line.",
    "Looking longer leaves the same patch hidden. You slide across the sofa instead.",
    "The earlier scene might suggest a time. Moving across the sofa lets you check it.",
  ],
  [
    "The last word is “six.” Compare the two seats again to see where it was hidden.",
    "You read the word that the vase hid.",
    "Look again at the final word. It says “six.”",
  ],
  [
    "The film stayed paused. The clue was there in both views.",
    "Exactly. Moving sideways changed your line of sight.",
    "The text stayed the same. More of it came into view.",
  ],
  [],
  [
    "A bigger square may still leave events out. Opening the agenda shows all four.",
    "The agenda gives you all four entries for that date.",
    "Last week can suggest a routine. This Friday’s list tells you what’s scheduled.",
  ],
  [
    "You went back to the source and caught an outdated entry.",
    "The duration was a guess. Checking the confirmation turned up a bigger change.",
    "The calendar entry looked like a clash. Checking with the original source saved you from cancelling too early.",
  ],
];

export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [other, setOther] = useState(false);
  const step = answers.length,
    scene = scenes[step];
  const heading = useRef<HTMLHeadingElement>(null);
  const last = useRef(0);
  useEffect(() => {
    if (last.current === step) return;
    last.current = step;
    heading.current?.focus({ preventScroll: true });
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 16)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [step]);
  const response = feedback[step - 1]?.[answers[step - 1]];
  return (
    <main className="cafe">
      <LivingRoom other={other} step={step} />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div key={step} className="cafe-copy">
          <small>Lesson 08 &nbsp; / &nbsp; {scene.label}</small>
          <h1 ref={heading} tabIndex={-1}>
            {scene.title}
          </h1>
          {response && <p>{response}</p>}
          <p>{scene.body}</p>
          {step >= 2 && step <= 4 && (
            <button onClick={() => setOther(!other)}>
              {other ? "Return to my seat" : "Try my friend’s seat"}
            </button>
          )}
          {scene.choices.length > 1 && scene.prompt ? (
            <h2>{scene.prompt}</h2>
          ) : (
            scene.prompt && <p>{scene.prompt}</p>
          )}
          {scene.choices.map((text, i) => (
            <button
              key={text}
              onClick={() => {
                setOther(step >= 1 && step < 4);
                setAnswers([...answers, i]);
              }}
            >
              {text}
            </button>
          ))}
          {!scene.choices.length && (
            <nav>
              <button
                onClick={() => {
                  setOther(false);
                  setAnswers([]);
                }}
              >
                Replay
              </button>
              <Link href="/lessons/09">Lesson 09 →</Link>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
