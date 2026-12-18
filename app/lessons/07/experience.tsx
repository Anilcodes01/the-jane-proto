"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { compare, items, layouts, places } from "./memory";
import "../01/cafe.css";
import "./packing.css";
const Case = dynamic(() => import("./suitcase"), { ssr: false });
type Phase = "intro" | "study" | "recall" | "review" | "lesson";
const blank = () => places.map(() => -1);
const names = (list: number[]) => list.map((i) => items[i]).join(", ");
export default function Experience() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [round, setRound] = useState(0);
  const [answers, setAnswers] = useState(blank);
  const [seconds, setSeconds] = useState(30);
  const [ready, setReady] = useState(false);
  const [confidence, setConfidence] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const layout = layouts[round];
  const result = compare(layout, answers);
  const visible = phase === "study" || phase === "review";
  useEffect(() => {
    if (phase !== "study" || !ready) return;
    const end = Date.now() + 30000;
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setSeconds(left);
      if (!left) setPhase("recall");
    }, 200);
    return () => clearInterval(timer);
  }, [phase, ready]);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    if (visible) window.scrollTo({ top: 0, behavior: "instant" });
    else if ((heading.current?.getBoundingClientRect().top ?? 0) < 12)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [phase, visible]);
  function start(index: number) {
    setAnswers(blank());
    setConfidence("");
    setSeconds(30);
    setRound(index);
    setPhase("study");
  }
  return (
    <main className="cafe packing" data-phase={phase}>
      <Case layout={layout} visible={visible} onReady={setReady} />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div key={phase} className="cafe-copy">
          <small>
            Lesson 07 &nbsp; / &nbsp;{" "}
            {phase === "lesson"
              ? "Daily practice"
              : "Weekend away · " + (round + 1) + " of 3"}
          </small>
          <h1 ref={heading} tabIndex={-1}>
            {
              {
                intro: "Did I pack it?",
                study: "Take a good look.",
                recall: "What was inside?",
                review: "Check your memory.",
                lesson: "Look away, then check.",
              }[phase]
            }
          </h1>
          {phase === "intro" && (
            <>
              <p>
                You’ve packed for a weekend away. Just before you leave, a
                friend asks where you put the camera. You remember packing it.
                Can you picture where it went?
              </p>
              <p>
                Open the case for 30 seconds. Notice six objects and their
                positions. Then you’ll put them back from memory.
              </p>
              <button onClick={() => start(0)}>Open the case</button>
            </>
          )}
          {phase === "study" && (
            <>
              <p>
                Scan the top row, then the bottom. Try linking each object to
                its neighbour.
              </p>
              <p role="timer">
                {ready ? seconds + " seconds left" : "Opening the case…"}
              </p>
              <button disabled={!ready} onClick={() => setPhase("recall")}>
                Close the case early
              </button>
            </>
          )}
          {phase === "recall" && (
            <>
              <p>
                Picture the case before opening the lists. Leave a space blank
                if you’re unsure.
              </p>
              <div className="packing-grid">
                {places.map((place, i) => (
                  <label key={place}>
                    {place}
                    <select
                      value={answers[i]}
                      onChange={(e) =>
                        setAnswers(
                          answers.map((v, j) =>
                            i === j ? Number(e.target.value) : v,
                          ),
                        )
                      }
                    >
                      <option value={-1}>Unsure</option>
                      {items.map((name, j) => (
                        <option
                          key={name}
                          value={j}
                          disabled={answers.includes(j) && answers[i] !== j}
                        >
                          {name}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
              <label className="packing-confidence">
                How many are in the right spot?
                <select
                  value={confidence}
                  onChange={(e) => setConfidence(e.target.value)}
                >
                  <option value="">Unsure</option>
                  {Array.from({ length: 7 }, (_, i) => (
                    <option key={i}>{i}</option>
                  ))}
                </select>
              </label>
              <button onClick={() => setPhase("review")}>
                Compare with the original
              </button>
            </>
          )}
          {phase === "review" && (
            <>
              <p>
                {confidence !== "" &&
                  "You expected " + confidence + " in the right spot. "}
                {6 - result.missed.length} of 6 objects remembered ·{" "}
                {result.exact.length} in the right spot.
              </p>
              {round === 0 && (
                <p>
                  The camera was in the bottom left.{" "}
                  {answers[3] === 0
                    ? "You could tell your friend exactly where to look."
                    : "Checking the case gave you a location you could trust."}
                </p>
              )}
              {result.moved.length > 0 && (
                <p>
                  Right object, different spot.{" "}
                  {result.moved
                    .map(
                      (i) =>
                        items[i] +
                        " → " +
                        places[layout.indexOf(i)].toLowerCase(),
                    )
                    .join(" · ")}
                </p>
              )}
              {result.missed.length > 0 && (
                <p>Missed — {names(result.missed)}</p>
              )}
              {result.added.length > 0 && <p>Added — {names(result.added)}</p>}
              <p>
                {result.added.length
                  ? "You filled in a gap with something that would fit the trip. A believable detail can still be absent."
                  : result.missed.length
                    ? "Leaving a gap tells you exactly what to check next time."
                    : result.moved.length
                      ? "You remembered the objects better than their positions. Next time, pair each one with a location."
                      : "You matched all six positions. Try a different arrangement to see which details stick."}
              </p>
              {round < 2 && (
                <button onClick={() => start(round + 1)}>
                  Try a new arrangement
                </button>
              )}
              <button onClick={() => setPhase("lesson")}>
                What did I learn?
              </button>
            </>
          )}
          {phase === "lesson" && (
            <>
              <p>
                Recognising an open suitcase is easier than describing it with
                the lid shut. Checking the original separates what you forgot
                from what you filled in.
              </p>
              <h2>Try it before your next errand.</h2>
              <p>
                Look at your shopping list for 30 seconds. Put it away and write
                what you remember. Compare both lists. Circle anything missing
                and underline anything you added.
              </p>
              <p>
                Use that second look for details that matter, like a train
                platform or a departure time. Confidence alone can’t verify
                them.
              </p>
              <nav>
                <button onClick={() => start(0)}>Replay</button>
                <Link href="/lessons/08">Lesson 08 →</Link>
              </nav>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
