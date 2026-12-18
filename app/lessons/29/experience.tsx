"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { screen, notes } from "./sources";
import "../01/cafe.css";

import { getScenes } from "./scenes";
const Table = dynamic(() => import("../01/cafe-scene"), { ssr: false });
export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [hint, setHint] = useState("");
  const step = answers.length;
  const first = answers[1] ?? 0;
  const scene = getScenes(first)[step];
  const [highlights, setHighlights] = useState(false);
  const paint = useCallback(
    (ctx: CanvasRenderingContext2D) => screen(ctx, step, first, highlights),
    [step, first, highlights],
  );
  const complete = step >= 6;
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
            Lesson 29 &nbsp; / &nbsp;{" "}
            {step < 6
              ? "Corner shots"
              : step === 6
                ? "What you learned"
                : step === 7
                  ? "Your turn"
                  : "Daily practice"}
          </small>
          <h1 ref={heading} tabIndex={-1}>
            {scene.title}
          </h1>
          <p>{scene.body}</p>

          {step === 4 && (
            <button
              aria-pressed={highlights}
              onClick={() => setHighlights(!highlights)}
            >
              {highlights
                ? "Show all 25 attempts"
                : "Show only the five highlights"}
            </button>
          )}
          {scene.prompt &&
            (scene.choices.length > 1 ? (
              <h2>{scene.prompt}</h2>
            ) : (
              <p>{scene.prompt}</p>
            ))}
          <div role="status">{hint && <p>{hint}</p>}</div>
          {scene.choices.map((text, i) => (
            <button
              key={text}
              onClick={() => {
                const correction = scene.hints?.[i] ?? "";
                setHint(correction);
                if (correction) return;
                setHighlights(false);
                setAnswers([...answers, i]);
              }}
            >
              {text}
            </button>
          ))}
          {!scene.choices.length && (
            <nav>
              <button onClick={() => setAnswers([])}>Replay</button>
              <Link href="/lessons/30">Lesson 30 →</Link>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
