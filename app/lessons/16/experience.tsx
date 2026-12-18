"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { paintChat } from "../11/phone";
import { conversation, questions, followups, notes, drills } from "./library";
import "../01/cafe.css";

const Table = dynamic(() => import("../01/cafe-scene"), { ssr: false });
const sources = [
  [
    "A yellow coat",
    "You introduced the coat. Arun’s “maybe” can’t independently confirm a detail he heard from you.",
  ],
  [
    "A yellow sign",
    "Arun mentioned the sign on his own. Your question left the colour and the object open.",
  ],
  [
    "Someone taking the umbrella",
    "Your wording assumed a person took it. Arun didn’t report seeing that.",
  ],
];
const titles = [
  "Caught in the rain.",
  "Who said it first?",
  "Check the detail.",
  "What would you tell the librarian?",
  "Take the answer out of the question.",
  "Rewrite the question.",
  "Try it today.",
];
export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const [draft, setDraft] = useState("");
  const [reveal, setReveal] = useState(false);
  const step = answers.length,
    opening = answers[0] ?? 0;
  const messages = conversation(answers);
  const paint = useCallback(
    (ctx: CanvasRenderingContext2D) => paintChat(ctx, conversation(answers)),
    [answers],
  );
  const cover = useCallback(
    (ctx: CanvasRenderingContext2D) => notes(ctx, opening),
    [opening],
  );
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!step) return;
    heading.current?.focus({ preventScroll: true });
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 16)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [step, index]);
  const choices = [
    questions,
    ["I did.", "Arun did.", "We both saw it independently."],
    followups,
    [
      "“Someone stole my umbrella.”",
      "“I can’t find my umbrella. Where’s the stand now?”",
      "“Someone in yellow must have it.”",
    ],
    ["Practise with five questions"],
  ];
  const correct = answers[1] === (opening === 1 ? 1 : 0);
  function next() {
    setDraft("");
    setReveal(false);
    if (index === drills.length - 1) setAnswers([...answers, 0]);
    else setIndex(index + 1);
  }
  return (
    <main className="cafe">
      <Table
        paint={paint}
        cover={step >= 4 ? cover : undefined}
        showBook={step >= 4}
        closeUp={step > 0 && step < 4}
      />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div className="cafe-copy" key={step + "-" + index}>
          <small>
            Lesson 16 &nbsp; / &nbsp;{" "}
            {step < 4
              ? "At the library"
              : step === 4
                ? "What you learned"
                : step === 5
                  ? "Practice · " + (index + 1) + " of 5"
                  : "Daily practice"}
          </small>
          <h1 ref={heading} tabIndex={-1}>
            {titles[step]}
          </h1>
          {step === 0 && (
            <>
              <p>
                Your umbrella isn’t where you left it. You vaguely remember a
                flash of yellow. Your friend Arun texts you.
              </p>
              <p>“{messages[0].text}”</p>
              <h2>What do you ask?</h2>
            </>
          )}
          {step === 1 && (
            <>
              <p>You asked, “{questions[opening]}”</p>
              <p>Arun replies, “{messages[2].text}”</p>
              <h2>
                Who introduced “{sources[opening][0].toLowerCase()}” into the
                conversation?
              </h2>
            </>
          )}
          {step === 2 && (
            <>
              <p>
                {correct ? "You traced it back. " : "Read the exchange again. "}
                {sources[opening][1]}
              </p>
              <h2>How would you follow up?</h2>
            </>
          )}
          {step === 3 && (
            <>
              <p>Arun replies, “{messages[4].text}”</p>
              <p>
                {
                  [
                    "Your question linked yellow to clothing. Arun only recalls the colour of the sign.",
                    "You asked for what he saw and got a place to check.",
                    "Your question assumes someone moved the umbrella. Arun didn’t see that happen.",
                  ][answers[2]]
                }
              </p>
            </>
          )}
          {step === 4 && (
            <>
              <p>
                {answers[3] === 1
                  ? "The librarian points you to the returns desk."
                  : "The librarian asks you to check the returns desk before reporting a theft."}{" "}
                You find your umbrella in the stand beside a yellow floor sign.
              </p>
              <p>{sources[opening][1]}</p>
              <p>
                Compare “Did someone in yellow take it?” with “What did you
                notice?” The first supplies a person, a colour and an action.
                The second lets Arun describe a sign. You can then check his
                account yourself.
              </p>
            </>
          )}
          {step === 5 && (
            <>
              <p>“{drills[index][0]}”</p>
              <label>
                How could you ask without suggesting the answer?
                <textarea
                  rows={2}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Try your own wording…"
                  style={{
                    display: "block",
                    width: "100%",
                    resize: "vertical",
                    margin: "14px 0",
                    padding: 14,
                    font: "16px/1.5 var(--serif)",
                    background: "#ffffff0f",
                    color: "inherit",
                    border: "1px solid #fff5",
                    borderRadius: 6,
                  }}
                />
              </label>
              {reveal ? (
                <>
                  <p aria-live="polite">“{drills[index][1]}”</p>
                  <p>{drills[index][2]}</p>
                  <button onClick={next}>
                    {index === 4 ? "Take it into your day" : "Next question"}
                  </button>
                </>
              ) : (
                <button onClick={() => setReveal(true)}>
                  {draft.trim() ? "Compare with an example" : "Show an example"}
                </button>
              )}
            </>
          )}
          {step === 6 && (
            <>
              <p>
                Before asking your next question, pick out any detail the other
                person hasn’t mentioned. Try asking without it. Listen for what
                they saw or heard before asking what they think it meant.
              </p>
              <h2>Did I learn that detail, or introduce it?</h2>
              <p>
                Even a neutral question can leave gaps. If the answer matters,
                check it against something you can verify.
              </p>
              <nav>
                <button
                  onClick={() => {
                    setAnswers([]);
                    setIndex(0);
                  }}
                >
                  Replay
                </button>
                <Link href="/lessons/17">Lesson 17 →</Link>
              </nav>
            </>
          )}
          {choices[step]?.map((text, i) => (
            <button key={text} onClick={() => setAnswers([...answers, i])}>
              {text}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
