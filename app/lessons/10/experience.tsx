"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { phone, journal, guesses, checks } from "./morning";
import "../01/cafe.css";
const Table = dynamic(() => import("../01/cafe-scene"), { ssr: false });
const scenes = [
  {
    label: "Monday morning",
    title: "An hour behind.",
    body: "You meant to wake up at seven. You open your eyes, reach for your phone and see 8:12 AM. You don’t remember hearing an alarm.",
    prompt: "What goes in your notebook first?",
    options: [
      "My alarm failed.",
      "I woke at 8:12 and don’t recall an alarm.",
      "I must have hit snooze.",
    ],
  },
  {
    label: "First guess",
    title: "What’s your hunch?",
    body: "You remember setting one daily alarm last night. Before you check it, choose a possible explanation. Your notebook will keep it, even if you change your mind.",
    prompt: "",
    options: guesses,
  },
  {
    label: "One check",
    title: "Where would you look?",
    body: "You’ve got a few minutes before you leave. Choose one thing to check on your own phone.",
    prompt: "",
    options: checks,
  },
  {
    label: "The settings",
    title: "Look at the time.",
    body: "The only alarm is switched on. It repeats every day at 7:00 PM.",
    prompt: "Which result belongs in the log?",
    options: [
      "I’m hopeless in the mornings.",
      "The alarm was set for seven in the evening.",
      "The phone must have changed the time.",
    ],
  },
  {
    label: "Your observation log",
    title: "Keep the first guess.",
    body: "You switch the alarm to 7 AM. Now compare what you first thought with what you found.",
    prompt: "",
    options: ["What did I learn?"],
  },
  {
    label: "What you learned",
    title: "Four lines worth keeping.",
    body: "Write down what you noticed before you explain it. Keep the guess separate. Record how you checked, then what you learned, even if the answer is still open.",
    prompt:
      "Keeping the misses helps you spot a habit, like blaming a device before checking its settings.",
    options: ["Try another situation"],
  },
  {
    label: "Your turn",
    title: "A quiet group chat.",
    body: "You posted a dinner invitation yesterday. No one has replied. You guessed nobody wanted to come. One friend now tells you they’re still checking their shifts.",
    prompt: "How would you record the result?",
    options: [
      "Nobody wants to come.",
      "Everyone’s checking their shifts.",
      "One person is checking. The others’ plans are unknown.",
    ],
  },
  {
    label: "Daily practice",
    title: "Your next five entries.",
    body: "Start today with a small event from your own routine. Keep four short lines in a private note. Leave names and personal details out.",
    prompt:
      "After five entries, count how many guesses were supported, contradicted or unresolved. Rewrite one early conclusion using only what you could verify.",
    options: [],
  },
];
const outcomes = [
  "Your guess matched the setting. Keeping the check shows how you know.",
  "You guessed the alarm was off. It was on, but set for the evening. Keep that difference in the log.",
  "You guessed you slept through the alarm. There was no morning alarm scheduled to sleep through.",
];
export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const step = answers.length,
    scene = scenes[step];
  const pending = step === 3 && answers[2] !== 0 && !checked;
  const view = step < 3 ? 0 : pending ? answers[2] + 1 : step === 3 ? 1 : 4;
  const paint = useCallback(
    (ctx: CanvasRenderingContext2D) => phone(ctx, view),
    [view],
  );
  const cover = useCallback(
    (ctx: CanvasRenderingContext2D) => journal(ctx, answers),
    [answers],
  );
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (step === 0) return;
    heading.current?.focus({ preventScroll: true });
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 16)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [step, pending]);
  return (
    <main className="cafe">
      <Table
        paint={paint}
        cover={cover}
        showBook={step === 1 || step === 4 || step === 5 || step === 7}
        closeUp={step === 3}
      />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div key={pending ? "check" : step} className="cafe-copy">
          <small>Lesson 10 &nbsp; / &nbsp; {scene.label}</small>
          {pending ? (
            <>
              <h1 ref={heading} tabIndex={-1}>
                {answers[2] === 1 ? "Volume at 65%." : "Battery at 80%."}
              </h1>
              <p>
                That’s the reading now. It can’t tell you whether an alarm was
                scheduled for seven this morning.
              </p>
              <button onClick={() => setChecked(true)}>
                Open the alarm schedule
              </button>
            </>
          ) : (
            <>
              <h1 ref={heading} tabIndex={-1}>
                {scene.title}
              </h1>
              {step === 1 && (
                <p>
                  {
                    [
                      "A failure is one explanation. Start with the time you saw.",
                      "You kept what you remember separate from what might have happened.",
                      "Snoozing is possible. You don’t remember doing it, so keep it as a guess.",
                    ][answers[0]]
                  }
                </p>
              )}
              {step === 2 && <p>Your guess: “{guesses[answers[1]]}”</p>}
              {step === 4 && (
                <p>
                  {
                    [
                      "One setting tells you very little about your habits.",
                      "You recorded the setting exactly.",
                      "You know the setting. Who changed it is still unclear.",
                    ][answers[3]]
                  }
                </p>
              )}
              {step === 7 && (
                <p>
                  {
                    [
                      "Silence leaves the others’ plans open.",
                      "One reply only explains one person’s situation.",
                      "You kept the confirmed detail and left the rest open.",
                    ][answers[6]]
                  }
                </p>
              )}
              <p>{scene.body}</p>
              {step === 4 && (
                <>
                  <p>
                    You woke at 8:12. Your guess was “{guesses[answers[1]]}”
                    {
                      [
                        "You checked the schedule",
                        "You checked the volume, then the schedule",
                        "You checked the battery, then the schedule",
                      ][answers[2]]
                    }
                    . The alarm showed 7 PM.
                  </p>
                  <p>{outcomes[answers[1]]}</p>
                </>
              )}
              {scene.options.length > 1 && scene.prompt ? (
                <h2>{scene.prompt}</h2>
              ) : (
                scene.prompt && <p>{scene.prompt}</p>
              )}
              {scene.options.map((text, i) => (
                <button key={text} onClick={() => setAnswers([...answers, i])}>
                  {text}
                </button>
              ))}
              {step === 7 && (
                <a
                  href="/observation-log.txt"
                  download
                  style={{
                    display: "inline-block",
                    paddingBlock: "14px",
                    textDecoration: "underline",
                    textUnderlineOffset: 5,
                  }}
                >
                  Download your blank observation log ↓
                </a>
              )}
              {!scene.options.length && (
                <nav>
                  <button
                    onClick={() => {
                      setAnswers([]);
                      setChecked(false);
                    }}
                  >
                    Replay
                  </button>
                  <Link href="/lessons/11">Lesson 11 →</Link>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}
