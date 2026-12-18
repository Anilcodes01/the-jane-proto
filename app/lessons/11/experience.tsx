"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { choices, repair, thread } from "./conversation";
import { court, paintChat } from "./phone";
import "../01/cafe.css";

const Table = dynamic(() => import("../01/cafe-scene"), { ssr: false });
const titles = [
  "One player short.",
  "There’s more coming.",
  "One detail to check.",
  "Say it back.",
  "Begin with an open invitation.",
  "“That was a rough day.”",
  "Try it once today.",
];
const prompts = [
  "You book the court for four friends every Sunday at eight. Arun usually gets there first. How do you reply?",
  "Arun is still typing. What do you do?",
  "You know why eight is difficult. What would help you plan the next game?",
  "What will you confirm before changing the booking?",
];
const practice = [
  "“Was it your manager again?”",
  "“Want to tell me about it?”",
  "“You should take tomorrow off.”",
];
const reflection = [
  "Asking about boredom gave Arun a theory to correct. You learned about the market only after you gave him room to explain.",
  "You explained why you were asking and left the answer open. Arun brought up the market himself.",
  "Your first question put Riya in the middle of the story. Giving Arun a fresh start brought out the real issue.",
];
export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [repaired, setRepaired] = useState(false);
  const step = answers.length;
  const retry = step === 1 && answers[0] !== 1 && !repaired;
  const messages = thread(answers, repaired);
  const latest = messages[messages.length - 1].text;
  const paint = useCallback(
    (ctx: CanvasRenderingContext2D) =>
      paintChat(ctx, thread(answers, repaired)),
    [answers, repaired],
  );
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!step) return;
    heading.current?.focus({ preventScroll: true });
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 16)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [step, retry]);
  const options = retry
    ? [repair]
    : step < 4
      ? choices[step]
      : step === 4
        ? ["Try another conversation"]
        : step === 5
          ? practice
          : [];
  return (
    <main className="cafe">
      <Table
        paint={paint}
        cover={court}
        closeUp={step > 0 && step < 5}
        showBook={step >= 5}
      />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div className="cafe-copy" key={retry ? "retry" : step}>
          <small>
            Lesson 11 &nbsp; / &nbsp;{" "}
            {step < 4
              ? "Sunday badminton"
              : step === 4
                ? "What you learned"
                : step === 5
                  ? "Your turn"
                  : "Daily practice"}
          </small>
          <h1 ref={heading} tabIndex={-1}>
            {retry ? "Give him a fresh start." : titles[step]}
          </h1>
          {step <= 4 && <p aria-live="polite">Arun · “{latest}”</p>}
          {retry ? (
            <p>
              Your question suggested a reason. Arun answered that part, but you
              still don’t know what changed. Try opening the conversation again.
            </p>
          ) : step < 4 ? (
            <p>{prompts[step]}</p>
          ) : step === 4 ? (
            <>
              <p>{reflection[answers[0]]}</p>
              <p>
                {answers[1] === 0
                  ? "Waiting gave you the useful detail."
                  : "Before Arun finished, it was easy to mistake a timing problem for a change of plans."}{" "}
                He still wants to play.{" "}
                {answers[3] === 2
                  ? "Your summary let him confirm the next step."
                  : "His correction matters. Check with him before booking next week."}
              </p>
            </>
          ) : step === 5 ? (
            <>
              <p>
                Your flatmate comes home, drops their bag and says they’ve had a
                rough day. You want to help.
              </p>
              <h2>How would you start?</h2>
            </>
          ) : (
            <>
              <p>
                {
                  [
                    "Naming their manager gives them a guess to respond to. Try asking if they feel like talking first.",
                    "You gave them a choice. If they say “Maybe later,” let that be enough.",
                    "You offered a solution before hearing what happened. Ask if they want to talk first.",
                  ][answers[5]]
                }
              </p>
              <p>
                In a low-stakes conversation, say why you’re asking. Try “I’d
                like to understand. How did it go for you?” Let them finish,
                then ask about one detail they mentioned.
              </p>
              <p>
                Afterwards, write down one thing your usual opening question
                might have missed.
              </p>
            </>
          )}
          {options.map((text, i) => (
            <button
              key={text}
              onClick={() =>
                retry ? setRepaired(true) : setAnswers([...answers, i])
              }
            >
              {text}
            </button>
          ))}
          {step === 6 && (
            <nav>
              <button
                onClick={() => {
                  setAnswers([]);
                  setRepaired(false);
                }}
              >
                Replay
              </button>
              <Link href="/lessons/12">Lesson 12 →</Link>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
