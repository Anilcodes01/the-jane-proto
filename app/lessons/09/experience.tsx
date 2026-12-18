"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { before, now, extra, compare, staples } from "./basket";
import "../01/cafe.css";
import "./market.css";
const Market = dynamic(() => import("./market"), { ssr: false });
const scenes = [
  {
    label: "Saturday shopping",
    title: "“Everything’s so expensive.”",
    body: "Last Saturday you paid ₹300 at the neighbourhood shop. Today you paid ₹450. You bought your usual milk, bread and apples, plus one extra item.",
    prompt:
      "Before checking the prices, estimate how much more the three usual items cost together.",
    options: [],
  },
  {
    label: "The receipts",
    title: "What’s a fair comparison?",
    body: "You have both receipts from the same shop. Your question is whether the usual groceries got more expensive.",
    prompt: "What would you compare?",
    options: [
      "The two totals.",
      "The same products in the same quantities.",
      "The costliest item each week.",
    ],
  },
  {
    label: "Side by side",
    title: "One extra line.",
    body: "This week’s receipt includes a ₹140 bottle of shampoo. The brands and quantities of the other three items match last week’s.",
    prompt: "How much more did the usual three cost?",
    options: ["₹150", "₹140", "₹10"],
  },
  {
    label: "The difference",
    title: "₹10 more for the same three.",
    body: "Milk went up ₹4, bread ₹2 and apples ₹4. The shampoo accounts for the other ₹140.",
    prompt: "Which claim fits both receipts?",
    options: [
      "My usual groceries went up 50%.",
      "These three items cost ₹310 today, up from ₹300 last week.",
      "Everything in the shop is getting expensive.",
    ],
  },
  {
    label: "What you learned",
    title: "Measure before making the leap.",
    body: "You spent 50% more at the checkout. The same three groceries cost about 3.3% more. Both numbers are accurate. They answer different questions.",
    prompt:
      "When you hear yourself say “expensive,” ask “Compared with what?” Choose what to measure, keep the comparison fair and let the result shape your claim.",
    options: ["Try it with time"],
  },
  {
    label: "Your turn",
    title: "“This queue takes forever.”",
    body: "On your next visit, you join the queue at 5:12. The cashier starts scanning at 5:18. You finish paying at 5:21.",
    prompt: "How long did you wait before service began?",
    options: ["Nine minutes.", "Six minutes.", "Three minutes."],
  },
  {
    label: "Check your claim",
    title: "Six minutes in line.",
    body: "The other three minutes were spent checking out. You remember being served almost immediately on your last visit.",
    prompt: "What could you tell a friend with confidence?",
    options: [
      "This shop is always slow.",
      "The cashier was slower than last week.",
      "I waited six minutes today.",
    ],
  },
  {
    label: "Daily practice",
    title: "Test one impression today.",
    body: "Before opening your phone’s screen time report, estimate how many minutes you spent on it yesterday. Then check yesterday’s total on that device.",
    prompt:
      "Say it back simply. “I estimated ___ minutes. The report showed ___. My estimate was ___ minutes off.” If you want to compare days, start with two similar weekdays.",
    options: [],
  },
];
const feedback = [
  [],
  [
    "The totals tell you how much you paid. They include different baskets.",
    "That keeps the comparison fair. Look for the line that appears only once.",
    "One price can change while others stay the same. Compare all three.",
  ],
  [
    "₹150 is the difference between the full bills.",
    "₹140 is the price of the extra purchase.",
    "Exactly. Removing the shampoo leaves ₹310.",
  ],
  [
    "The 50% jump describes the full bill, including the shampoo.",
    "That wording says exactly what changed and when.",
    "Two receipts only cover the products you bought.",
  ],
  [],
  [
    "Nine minutes includes the time spent paying.",
    "Right. The wait ended when scanning began.",
    "Three minutes measures the checkout itself.",
  ],
  [
    "“Always” would take evidence from more visits.",
    "You didn’t time last week’s checkout, so you can’t compare cashiers.",
    "You kept the claim to the interval you actually measured.",
  ],
];
export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [guess, setGuess] = useState("");
  const [matched, setMatched] = useState(false);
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
    <main className="cafe market">
      <Market step={step} matched={matched} />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div key={step} className="cafe-copy">
          <small>Lesson 09 &nbsp; / &nbsp; {scene.label}</small>
          <h1 ref={heading} tabIndex={-1}>
            {scene.title}
          </h1>
          {response && <p>{response}</p>}
          <p>{scene.body}</p>
          {step === 3 && <p>{compare(answers[0])}</p>}
          {step === 2 && (
            <>
              <button onClick={() => setMatched(!matched)}>
                {matched ? "Show the full receipts" : "Compare matching items"}
              </button>
              {matched && (
                <p>
                  {staples
                    .map(
                      (item) =>
                        item.name.split(" ·")[0] +
                        " ₹" +
                        item.before +
                        " → ₹" +
                        item.now,
                    )
                    .join(" · ")}
                  <br />
                  Total ₹{before} → ₹{now}
                </p>
              )}
            </>
          )}
          {scene.options.length > 1 ? (
            <h2>{scene.prompt}</h2>
          ) : (
            <p>{scene.prompt}</p>
          )}
          {step === 0 && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setAnswers([Number(guess)]);
              }}
            >
              <label>
                My estimate (₹)
                <input
                  type="number"
                  required
                  min="0"
                  max={now + extra}
                  step="1"
                  inputMode="numeric"
                  placeholder="0"
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                />
              </label>
              <button type="submit">
                Check the receipts <span>→</span>
              </button>
            </form>
          )}
          {scene.options.map((text, i) => (
            <button key={text} onClick={() => setAnswers([...answers, i])}>
              {text}
            </button>
          ))}
          {step === scenes.length - 1 && (
            <nav>
              <button
                onClick={() => {
                  setMatched(false);
                  setGuess("");
                  setAnswers([]);
                }}
              >
                Replay
              </button>
              <Link href="/lessons/10">Lesson 10 →</Link>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
