"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { screen, notebook, stops } from "./memory";
import "../01/cafe.css";

const Table = dynamic(() => import("../01/cafe-scene"), { ssr: false });
const ratings = [
  "Right item, right place",
  "Right item, wrong stop",
  "A different item came to mind",
  "I drew a blank",
];
type Phase = "list" | "walk" | "turn" | "recall" | "result" | "practice";

export default function Experience() {
  const [phase, setPhase] = useState<Phase>("list");
  const [position, setPosition] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [scores, setScores] = useState<number[]>([]);
  const done = phase === "result" || phase === "practice";
  const index = phase === "list" || phase === "turn" ? -1 : position;
  const visible = phase === "walk" || revealed;
  const paint = useCallback(
    (ctx: CanvasRenderingContext2D) =>
      screen(ctx, index, visible, done || phase === "turn"),
    [index, visible, done, phase],
  );
  const cover = useCallback(
    (ctx: CanvasRenderingContext2D) => notebook(ctx, done),
    [done],
  );
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (phase === "list") return;
    heading.current?.focus({ preventScroll: true });
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 16)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [position, phase, revealed]);
  const stop = stops[position];
  const last = position === stops.length - 1;
  function restart(next: Phase) {
    setScores([]);
    setPosition(0);
    setRevealed(false);
    setPhase(next);
  }
  function rate(value: number) {
    setScores([...scores, value]);
    setRevealed(false);
    if (last) setPhase("result");
    else setPosition(position + 1);
  }
  const count = (n: number) => scores.filter((score) => score === n).length;
  const title = {
    list: "Five things on the way home.",
    walk: stop.place,
    turn: "Put the list away.",
    recall: stop.place,
    result: count(0) + " of 5 in place.",
    practice: "Build your own route.",
  }[phase];
  return (
    <main className="cafe">
      <Table
        paint={paint}
        cover={cover}
        showBook={done}
        closeUp={index >= 0 && !done}
      />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div key={phase + position} className="cafe-copy">
          <small>
            Lesson 31 &nbsp; / &nbsp;{" "}
            {done
              ? phase === "result"
                ? "What you learned"
                : "Daily practice"
              : index >= 0
                ? (phase === "walk" ? "Imagine" : "Recall") +
                  " · " +
                  (position + 1) +
                  " of 5"
                : "The shopping list"}
          </small>
          <h1 ref={heading} tabIndex={-1}>
            {title}
          </h1>
          {phase === "list" && (
            <>
              <p>
                You’re finishing breakfast at a café when your flatmate asks you
                to pick up a lemon, bread, eggs, milk and bananas.
              </p>
              <p>
                Try remembering them without repeating the list. Picture a walk
                through your home. At each stop, give one item something strange
                to do.
              </p>
              <button onClick={() => setPhase("walk")}>
                Start at the front door
              </button>
            </>
          )}
          {phase === "walk" && (
            <>
              <p>{stop.cue}</p>
              <p>
                Hold that image for a moment. Can you picture it happening in
                your own home?
              </p>
              <button
                onClick={() =>
                  last ? restart("turn") : setPosition(position + 1)
                }
              >
                {last
                  ? "Head to the shop"
                  : "Continue to the " +
                    stops[position + 1].place.toLowerCase()}
              </button>
            </>
          )}
          {phase === "turn" && (
            <>
              <p>
                You’re at the shop. Walk the route again in your mind, from the
                front door to the dining table.
              </p>
              <p>
                At each place, say the item to yourself before revealing it.
                Keep track of what came to mind, even if you mixed up two stops.
              </p>
              <button onClick={() => setPhase("recall")}>
                Recall the first item
              </button>
            </>
          )}
          {phase === "recall" &&
            (!revealed ? (
              <>
                <p>Picture this spot. What happened here?</p>
                <button onClick={() => setRevealed(true)}>
                  Reveal the item
                </button>
              </>
            ) : (
              <>
                <h2 aria-live="polite">{stop.item}</h2>
                <p>{stop.cue}</p>
                {ratings.map((rating, i) => (
                  <button key={rating} onClick={() => rate(i)}>
                    {rating}
                  </button>
                ))}
              </>
            ))}
          {phase === "result" && (
            <>
              <p>
                Wrong stop · {count(1)} &nbsp; Other item · {count(2)} &nbsp;
                Blank · {count(3)}
              </p>
              <p>
                You built a five-stop memory palace. Each familiar place gave
                you a cue, and the unusual action tied that cue to one item. The
                fixed walk gave you the order.
              </p>
              {scores.map(
                (score, i) =>
                  score !== 0 && (
                    <p key={i}>
                      {stops[i].place} · {stops[i].cue}
                    </p>
                  ),
              )}
              <p>
                {count(0) === 5
                  ? "Try the same walk after a delay to see which images last."
                  : "For each missed stop, change the image. Add a sound, a texture or a movement you can feel."}
              </p>
              <button onClick={() => restart("recall")}>
                Test the same route again
              </button>
              <button onClick={() => setPhase("practice")}>
                Try it in daily life
              </button>
            </>
          )}
          {phase === "practice" && (
            <>
              <p>
                Test this list again in ten minutes and tomorrow before looking
                at your notes. Record correct items, swaps, unrelated answers
                and blanks separately.
              </p>
              <p>
                For your next short talk, choose a different route. Place your
                opening, problem, example, solution and request at five distinct
                landmarks. Walk it once, then rehearse without notes.
              </p>
              <p>
                Keep one list per route while learning. If a stop keeps failing,
                make the image interact more directly with that place.
              </p>
              <nav>
                <button onClick={() => restart("list")}>Replay</button>
                <Link href="/">Workbook →</Link>
              </nav>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
