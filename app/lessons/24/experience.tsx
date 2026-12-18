"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { screen, notes } from "./sources";
import "../01/cafe.css";

import { getScenes, reports } from "./scenes";
const Table = dynamic(() => import("../01/cafe-scene"), { ssr: false });
export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [hint, setHint] = useState("");
  const step = answers.length;
  const scene = getScenes(answers[1] ?? 0)[step];
  const [visited, setVisited] = useState<number[]>([]);
  const current = visited.at(-1) ?? 0;
  const remaining = reports.filter((_, i) => !visited.includes(i));
  const inspecting = step === 2 && remaining.length > 0;
  const paint = useCallback(
    (ctx: CanvasRenderingContext2D) => screen(ctx, step, current),
    [step, current],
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
            Lesson 24 &nbsp; / &nbsp;{" "}
            {step < 6
              ? "Sunday market"
              : step === 6
                ? "What you learned"
                : step === 7
                  ? "Your turn"
                  : "Daily practice"}
          </small>
          <h1 ref={heading} tabIndex={-1}>
            {step === 2 ? reports[current].name : scene.title}
          </h1>
          <p aria-live="polite">
            {step === 2 ? reports[current].origin : scene.body}
          </p>
          {inspecting &&
            remaining.map((report) => (
              <button
                key={report.name}
                onClick={() =>
                  setVisited([...visited, reports.indexOf(report)])
                }
              >
                Inspect {report.name}
              </button>
            ))}

          {!inspecting &&
            scene.prompt &&
            (scene.choices.length > 1 ? (
              <h2>{scene.prompt}</h2>
            ) : (
              <p>{scene.prompt}</p>
            ))}
          <div role="status">{hint && <p>{hint}</p>}</div>
          {!inspecting &&
            scene.choices.map((text, i) => (
              <button
                key={text}
                onClick={() => {
                  const correction = scene.hints?.[i] ?? "";
                  setHint(correction);
                  if (correction) return;
                  if (step === 1) setVisited([i]);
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
                  setVisited([]);
                  setAnswers([]);
                }}
              >
                Replay
              </button>
              <Link href="/lessons/25">Lesson 25 →</Link>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
