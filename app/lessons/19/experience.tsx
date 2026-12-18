"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { screen, notes } from "./sources";
import "../01/cafe.css";

const Table = dynamic(() => import("../01/cafe-scene"), { ssr: false });
const scenes = [
  {
    title: "Two pizzas, two offers.",
    body: "You and Riya are ordering two margheritas for movie night. The basket comes to ₹500. You like the 20% coupon. Riya says free delivery will cost less.",
    prompt: "What are you trying to settle?",
    choices: [
      "Which offer sounds more generous?",
      "Which leaves us less to pay for this order?",
      "Who usually finds the best deals?",
    ],
  },
  {
    title: "“What would change your mind?”",
    body: "Riya says, “If the coupon leaves us with a smaller bill, I’ll take it. Would you switch if delivery costs more than you save?”",
    prompt: "How would you answer?",
    choices: [
      "“I always use the coupon.”",
      "“Let’s see the numbers and decide what counts then.”",
      "“Yes. Let’s take the lower checkout total. If they tie, either works.”",
    ],
  },
  {
    title: "Before you tap apply.",
    body: "You both agree to take the lower final bill. The app lets you preview either offer without placing an order.",
    prompt: "How will you compare them?",
    choices: [
      "Keep the pizzas, address and delivery time the same. Switch only the offer.",
      "Try the coupon with a smaller pizza.",
      "Compare the coupon price before fees with the other final bill.",
    ],
  },
  {
    title: "The checkout totals.",
    body: "The coupon saves ₹100, but delivery adds ₹110. That comes to ₹510. With free delivery the bill is ₹500.",
    prompt: "Which message honours your agreement?",
    choices: [
      "“I still saved a hundred. Let’s use the coupon.”",
      "“Free delivery is ₹10 cheaper tonight. Let’s take it.”",
      "“We should always pick free delivery.”",
    ],
  },
  {
    title: "“I’d rather eat sooner.”",
    body: "Riya notices an express option for ₹30 extra. It promises to arrive 20 minutes earlier. You’d happily wait.",
    prompt: "What can the bill settle now?",
    choices: [
      "The cheaper option is better for everyone.",
      "Express is worth it because it’s quicker.",
      "We know the extra cost. How much do we care about starting the film earlier?",
    ],
  },
  {
    title: "What would settle it?",
    body: "You were looking at the discount. Riya was looking at delivery. Once you both picked the final bill as the deciding number, you could change your mind without losing face.",
    prompt:
      "Ask each other what would change your minds before checking. Keep the comparison fair and stick to the agreed rule, even when your pick loses. The bill settled price. Only you two can decide what an earlier dinner is worth.",
    choices: ["Try it on the way to class"],
  },
  {
    title: "Is the shortcut faster?",
    body: "You and a classmate agreed to switch routes if the shortcut saved five minutes on a typical morning. Today it saved seven, but roadworks slowed the usual route for one day.",
    prompt: "What would you say?",
    choices: [
      "“It won today. Let’s compare again on ordinary mornings before we switch.”",
      "“Seven minutes proves it. We’re switching.”",
      "“Let’s make it ten minutes instead.”",
    ],
  },
  {
    title: "Try one small disagreement.",
    body: "Next time you disagree about something practical, ask, “What result would change your mind?” Give your own answer too. Agree on a simple check together.",
    prompt:
      "For example, if you disagree about which study spot is quieter, count interruptions for the same half hour on similar days. If the results are mixed, say so. If you just like the window seat, say that too. Would you accept the same test if your favourite lost?",
    choices: [],
  },
];
const feedback = [
  [
    "A big headline can hide a fee. You both want to spend less tonight.",
    "That gives you a specific question both bills can answer.",
    "Past wins won’t price this basket. You narrow it down to tonight’s bill.",
  ],
  [
    "A habit leaves no room for a different result. Riya suggests using the final bill.",
    "Waiting makes it tempting to pick whichever number favours you. Riya suggests agreeing now.",
    "You’ve named a result you’d accept even if your pick loses.",
  ],
  [
    "Only the offer changes, so you can see its effect.",
    "A smaller pizza would change the order too. You restore both pizzas before checking.",
    "Both totals need to include fees. You open both checkout previews.",
  ],
  [
    "The discount is real, but the delivery charge wipes it out. Your rule favours free delivery.",
    "You applied the rule even though your first choice lost.",
    "A bigger basket could change the saving. You only checked tonight’s order.",
  ],
  [
    "The cheapest bill answers the price question. Riya also cares about time.",
    "You know the time estimate. You still need to agree on what it’s worth.",
    "You spotted a new question about what matters to each of you.",
  ],
  [],
  [
    "You kept the five-minute rule and recognised that today was unusual.",
    "You agreed on a typical morning. The roadworks make today hard to interpret.",
    "Changing the threshold after seeing the result moves the goalposts. Keep five minutes and try a typical day.",
  ],
];
export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [review, setReview] = useState(false);
  const step = answers.length,
    scene = scenes[step];

  const view = review ? 2 : step;
  const paint = useCallback(
    (ctx: CanvasRenderingContext2D) => screen(ctx, view),
    [view],
  );
  const complete = step >= 5;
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
  const response = feedback[step - 1]?.[answers[step - 1]];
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
            Lesson 19 &nbsp; / &nbsp;{" "}
            {step < 5
              ? "Movie night"
              : step === 5
                ? "What you learned"
                : step === 6
                  ? "Your turn"
                  : "Daily practice"}
          </small>
          <h1 ref={heading} tabIndex={-1}>
            {scene.title}
          </h1>
          {response && <p>{response}</p>}
          <p>{scene.body}</p>
          {step === 3 && (
            <button onClick={() => setReview(!review)}>
              {review ? "See checkout totals" : "Review the offers"}
            </button>
          )}
          {scene.prompt &&
            (scene.choices.length > 1 ? (
              <h2>{scene.prompt}</h2>
            ) : (
              <p>{scene.prompt}</p>
            ))}
          {scene.choices.map((text, i) => (
            <button
              key={text}
              onClick={() => {
                setReview(false);
                setAnswers([...answers, i]);
              }}
            >
              {text}
            </button>
          ))}
          {!scene.choices.length && (
            <nav>
              <button onClick={() => setAnswers([])}>Replay</button>
              <Link href="/lessons/20">Lesson 20 →</Link>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
