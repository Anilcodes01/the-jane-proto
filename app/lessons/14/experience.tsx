"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import "../01/cafe.css";

const Kitchen = dynamic(() => import("./kitchen"), { ssr: false });
const scenes = [
  {
    title: "“The dishes again.”",
    body: "You’ve just washed up. Your flatmate Nia comes in to make dinner and sighs. “Every time I want to cook, I have to deal with the dishes first.”",
    prompt: "What do you say?",
    choices: [
      "“But I just washed them.”",
      "“Sounds like you’re getting stuck with the washing up. Is that it?”",
      "“You’re angry because I left them out.”",
    ],
  },
  {
    title: "“It’s the space.”",
    body: "“When I come home at six, the drying rack takes up the whole counter next to the sink.”",
    prompt: "Check what she means in your own words.",
    choices: [
      "“So you need that spot clear when you start dinner. Have I got that right?”",
      "“The whole counter?”",
      "“You want me to put every dish away immediately.”",
    ],
  },
  {
    title: "One board’s worth.",
    body: "Nia holds up a chopping board. “I only need enough room for this.”",
    prompt: "What would you ask next?",
    choices: [
      "“Should we take turns doing dishes?”",
      "“Would moving the rack to the left give you enough room?”",
      "“Why didn’t you say that earlier?”",
    ],
  },
  {
    title: "Try the new spot.",
    body: "You slide the rack to the other side of the sink. Nia lays the board flat and starts slicing tomatoes.",
    prompt: "What would you agree on for tomorrow?",
    choices: [
      "“I’ll make sure the dishes are dry by six.”",
      "“We’ll leave this space free for dinner. Does that work?”",
      "“Fine, I’ll do all the cooking.”",
    ],
  },
  {
    title: "Reflect meaning, then check it.",
    body: "“The dishes” was the subject. A clear place to chop vegetables was the need. Once you understood that, you could offer a change that actually helped.",
    prompt:
      "Try a short summary in your own words. Ask if it fits. If they correct you, let that change your next question. You can understand a concern before agreeing on a solution.",
    choices: ["Try another conversation"],
  },
  {
    title: "“I hate group trips.”",
    body: "Your cousin explains, “By the time I see the group chat, everyone’s already booked their train.”",
    prompt: "Which reply leaves room for a correction?",
    choices: [
      "“You’re jealous they planned it without you.”",
      "“You’d like a say in which train we take. Is that right?”",
      "“I’ll book your ticket for you next time.”",
    ],
  },
  {
    title: "“I’m fine with the train.”",
    body: "“I need to know the dates before I ask for time off.”",
    prompt: "How do you use that correction?",
    choices: [
      "“How much notice do you need for the dates?”",
      "“So you’d prefer a later train?”",
      "“That’s what I meant.”",
    ],
  },
  {
    title: "Try it twice today.",
    body: "Ask someone who’s happy to practise to describe a small frustration. Listen, then try “It sounds like the part that matters is ___. Did I get that right?”",
    prompt:
      "Use their correction in a second summary. Afterwards, ask yourself what changed between the two versions. A useful measure is how accurately you can describe their concern, even if you disagree.",
    choices: [],
  },
];
const replies = [
  [
    "“I know you did. I’m talking about where they go afterwards.”",
    "“No, you’ve done the washing up. It’s where they’re drying.”",
    "“Please don’t tell me how I feel. I’m trying to explain what’s in the way.”",
  ],
  [
    "“Yes, just while I’m getting dinner ready.”",
    "“Well, the bit next to the sink. That’s where I prep.”",
    "“They can stay out to dry. I just need a little room.”",
  ],
  [
    "“The washing up is fine. Could we try the rack on the left?”",
    "“Let’s try it. The left side is usually empty.”",
    "“I’m telling you now. Can we try the rack on the left?”",
  ],
  [
    "You offered a deadline for dry dishes. Nia only needed room to cook.",
    "Nia agrees. You checked the arrangement with her before making it a routine.",
    "Taking over dinner solves a different problem. Nia wanted to cook.",
  ],
  [],
  [
    "You named a feeling your cousin never mentioned. They explain what matters to them.",
    "Your summary was a little off. Asking made it easy for your cousin to correct it.",
    "You offered to buy a ticket before checking what would help.",
  ],
  [
    "“Two weeks would be perfect.” Your question turned the correction into a useful plan.",
    "Your cousin has already said the train is fine. Ask how far in advance they need the dates.",
    "You don’t need to defend the first guess. Try “So it’s the notice you need. How much would help?”",
  ],
];
export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length,
    scene = scenes[step];
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!step) return;
    heading.current?.focus({ preventScroll: true });
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 16)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [step]);
  const reply = replies[step - 1]?.[answers[step - 1]];
  return (
    <main className="cafe">
      <Kitchen cleared={step >= 3} />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div className="cafe-copy" key={step}>
          <small>
            Lesson 14 &nbsp; / &nbsp;{" "}
            {step < 4
              ? "The shared kitchen"
              : step === 4
                ? "What you learned"
                : step < 7
                  ? "Your turn"
                  : "Daily practice"}
          </small>
          <h1 ref={heading} tabIndex={-1}>
            {scene.title}
          </h1>
          {reply && <p>{reply}</p>}
          <p>{scene.body}</p>
          {scene.choices.length > 1 ? (
            <h2>{scene.prompt}</h2>
          ) : (
            <p>{scene.prompt}</p>
          )}
          {scene.choices.map((text, i) => (
            <button key={text} onClick={() => setAnswers([...answers, i])}>
              {text}
            </button>
          ))}
          {!scene.choices.length && (
            <nav>
              <button onClick={() => setAnswers([])}>Replay</button>
              <Link href="/lessons/15">Lesson 15 →</Link>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
