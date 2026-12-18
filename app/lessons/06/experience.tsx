"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import "../01/cafe.css";

const Birthday = dynamic(() => import("./birthday"), { ssr: false });
const message =
  "I called the bakery. They can have the chocolate cake ready by six.";
const scenes = [
  {
    label: "The birthday",
    title: "Everyone’s coming at seven.",
    body: "It’s your sister’s birthday. You’re setting the table when Sam sends a voice message about the cake.",
    prompt: "",
    options: ["What did Sam say?"],
  },
  {
    label: "From memory",
    title: "Which words did you hear?",
    body: "You’re about to update the family group chat. Try to recall Sam’s words before you send anything.",
    prompt: "",
    options: [
      "“They’ll deliver the cake by six.”",
      "“They can have the chocolate cake ready by six.”",
      "“I ordered the chocolate cake for six.”",
    ],
  },
  {
    label: "One small word",
    title: "“They can.”",
    body: "The bakery has time to make the cake. You still need to know whether there’s an order.",
    prompt: "What would you ask Sam?",
    options: [
      "“What time will it get here?”",
      "“Why didn’t you order it?”",
      "“Did you place the order or just check availability?”",
    ],
  },
  {
    label: "Sam replies",
    title: "“I only checked.”",
    body: "Sam adds, “I’ll place the order now. They don’t deliver. Can you pick it up at six?”",
    prompt: "How would you confirm the plan?",
    options: [
      "“You’ll order it now. I’ll collect it at six. Send me the order number?”",
      "“Great, so it’s all sorted.”",
      "“I’ll wait for you to bring it at six.”",
    ],
  },
  {
    label: "What you learned",
    title: "Listen for exact words.",
    body: "Sam sends the order number. At six you collect the cake. The first message gave you a possibility. The second conversation gave you a plan.",
    prompt:
      "Before passing a message on, repeat the key phrase to yourself. Ask what you added, check that detail with the speaker, then say back who will do what and when.",
    options: ["Try another conversation"],
  },
  {
    label: "Your turn",
    title: "A lift home.",
    body: "After the party, a friend says, “I’m heading your way later.” You need to leave by nine.",
    prompt: "What have they offered so far?",
    options: [
      "A lift home before nine.",
      "They mentioned their direction. A lift and time are still open.",
      "A lift whenever they leave.",
    ],
  },
  {
    label: "Check the meaning",
    title: "You need a ride.",
    body: "Your friend is putting on their coat. You have a moment to ask before they leave.",
    prompt: "What would you say?",
    options: [
      "“Could I get a lift? I need to leave by nine.”",
      "“You said you’d take me. Shall we go?”",
      "“So I’ll see you outside at nine?”",
    ],
  },
  {
    label: "Daily practice",
    title: "Catch one extra assumption.",
    body: "Your friend says, “Sure, I’m leaving at eight thirty.” Now you can confirm, “I’ll meet you outside at eight thirty.”",
    prompt:
      "Today, listen for three loose words like “soon,” “ready” or “confirmed.” Pick one that affects your plans. Ask gently, “When you say soon, do you mean before lunch?” Leave room for a different answer.",
    options: [],
  },
];
const feedback = [
  [],
  [
    "You added delivery. Sam said the cake could be ready, without saying how it would reach you.",
    "You kept the word “can.” That’s the part worth checking.",
    "You remembered an order. Sam only mentioned a call and what the bakery could do.",
  ],
  [
    "Asking about arrival assumes an order and delivery. Sam clears up both.",
    "That question assumes Sam was responsible. Asking whether the order went through leaves room for either answer.",
    "You gave Sam room to clarify exactly how far things had gone.",
  ],
  [
    "You named both jobs and asked for a way to check the order.",
    "“Sorted” leaves the pickup unclear. You call back to confirm you’ll collect it.",
    "Sam asked you to collect it. You check again and agree to pick it up.",
  ],
  [],
  [
    "You supplied both the ride and the deadline.",
    "Exactly. You kept their words separate from what you hoped they meant.",
    "Going the same way makes a lift possible. You still need to ask.",
  ],
  [
    "You asked for the ride and gave a time that matters.",
    "That turns a direction into a promise. You pause and ask if they have room.",
    "You’ve chosen a time for both of you. You check whether a lift works first.",
  ],
];

function VoiceNote() {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const active = useRef<SpeechSynthesisUtterance | null>(null);
  useEffect(
    () => () => {
      if (active.current) {
        active.current = null;
        window.speechSynthesis.cancel();
      }
    },
    [],
  );
  function play() {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      setFailed(true);
      return;
    }
    if (active.current) {
      active.current = null;
      window.speechSynthesis.cancel();
      setPlaying(false);
      return;
    }
    const line = new SpeechSynthesisUtterance(message);
    line.lang = "en-IN";
    line.rate = 0.94;
    active.current = line;
    const finish = (event: Event) => {
      if (active.current !== line) return;
      active.current = null;
      setPlaying(false);
      if (event.type === "error") setFailed(true);
    };
    line.onend = finish;
    line.onerror = finish;
    setPlaying(true);
    window.speechSynthesis.speak(line);
  }
  return (
    <>
      {!failed && (
        <button type="button" onClick={play}>
          {playing ? "Stop playback" : "Play Sam’s message"}
        </button>
      )}
      <details open={failed || undefined} style={{ marginBlock: "12px 20px" }}>
        <summary style={{ cursor: "pointer" }}>Read the message</summary>
        <p>“{message}”</p>
      </details>
    </>
  );
}
export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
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
    <main className="cafe">
      <Birthday served={step >= 4} />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div className="cafe-copy" key={step}>
          <small>Lesson 06 &nbsp; / &nbsp; {scene.label}</small>
          <h1 ref={heading} tabIndex={-1}>
            {scene.title}
          </h1>
          {response && <p>{response}</p>}
          <p>{scene.body}</p>
          {step === 0 && <VoiceNote />}
          {step === 1 && (
            <button onClick={() => setAnswers([])}>
              Hear or read it again
            </button>
          )}
          {step === 2 && <p>“{message}”</p>}
          {scene.prompt && scene.options.length > 1 ? (
            <h2>{scene.prompt}</h2>
          ) : (
            scene.prompt && <p>{scene.prompt}</p>
          )}
          {scene.options.map((text, i) => (
            <button key={text} onClick={() => setAnswers([...answers, i])}>
              {text}
            </button>
          ))}
          {!scene.options.length && (
            <nav>
              <button onClick={() => setAnswers([])}>Replay</button>
              <Link href="/lessons/07">Lesson 07 →</Link>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
