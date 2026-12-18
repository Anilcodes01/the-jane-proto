"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import "../01/cafe.css";

const Jersey = dynamic(() => import("./jersey"), { ssr: false });
const opening = [
  "“Twelve, right? Everyone else has confirmed.”",
  "“I wrote down 12. I might have flipped the digits. What number should I put?”",
  "“We’re all good to print, yeah?”",
];
const scenes = [
  {
    title: "Before the ink dries.",
    body: "You’re captain of a neighbourhood football team. The print shop sends a preview of the last shirt. Your newest teammate, Ali, is beside you. You’ve put 12 on his back.",
    prompt: "How do you check before approving it?",
    choices: opening,
  },
  {
    title: "“Actually, it’s 21.”",
    body: "Ali shows you the original sign-up sheet. Next to his name, in his handwriting, is 21.",
    prompt: "How do you respond?",
    choices: [
      "“That’s not what you told me.”",
      "“It’s only a number. Can you keep 12?”",
      "“Thanks for catching that. I’ll change it now.”",
    ],
  },
  {
    title: "The shop is waiting.",
    body: "Your team’s shared order still says 12. The printer works from that list.",
    prompt: "What do you do before printing?",
    choices: [
      "Change the order to 21 and send Ali the new preview.",
      "Tell Ali you’ll remember.",
      "Approve 12 and correct it afterwards.",
    ],
  },
  {
    title: "Check the final version.",
    body: "Ali looks over the updated preview. “Yes, 21. That’s mine.” The shop can print it now.",
    prompt: "What made this check more reliable?",
    choices: [
      "You sounded certain.",
      "Ali could name his number and check the updated order.",
      "He agreed with you quickly.",
    ],
  },
  {
    title: "Make it easy to correct you.",
    body: "A new teammate might hesitate to contradict the captain. Saying where you might be wrong gives them a specific detail to check. How you react tells them whether it’s worth speaking up next time.",
    prompt:
      "State what you have, name the possible mix-up and ask for the right detail. Thank them and change the record while you still can.",
    choices: ["Try another conversation"],
  },
  {
    title: "Two gates, one park.",
    body: "You’re organising a picnic. Your draft invitation says “North Gate.” A friend who knows the park replies, “Looks good!”",
    prompt: "How do you check the meeting point?",
    choices: [
      "“Great, I’ll send it now.”",
      "“It’s definitely North Gate, correct?”",
      "“I may have mixed up the gates. Which one is beside the playground?”",
    ],
  },
  {
    title: "“That’s the East Gate.”",
    body: "Your friend sends a map pin. The draft still says North Gate.",
    prompt: "What do you send back?",
    choices: [
      "“Thanks. I’ve changed it to East Gate and added your pin. Does that match?”",
      "“You said it looked good!”",
      "“I’ll just tell people when they arrive.”",
    ],
  },
  {
    title: "Try it once today.",
    body: "Choose a plan you’re making with someone. Before it’s final, name the part you’re least sure of. Try “I’ve got Thursday at six. I may have copied the old time. What’s on your calendar?”",
    prompt:
      "Compare the final plan with your first version. If something changed, thank the person and update the shared note. How did you respond when they corrected you?",
    choices: [],
  },
];
const feedback = [
  [
    "Your first question made a quick yes easy. Giving Ali room to supply the number revealed the mix-up.",
    "Naming a mistake you might have made let Ali correct the number without having to challenge you.",
    "“All good” didn’t tell you which detail Ali checked. Asking for the number did.",
  ],
  [
    "Ali goes quiet. You check the sheet again and thank him for pointing it out.",
    "Ali says, “I’d really like 21.” You still have time to fix it.",
    "You accepted the correction without making Ali defend it.",
  ],
  [
    "The shared list and the preview now agree.",
    "A promise leaves the printer looking at 12. You update the list and request a fresh preview.",
    "The shop pauses for final approval. You correct the list and get a fresh preview before anything is printed.",
  ],
  [
    "Confidence didn’t catch the reversed digits.",
    "Exactly. You gave Ali a way to correct the detail and see the change.",
    "A quick yes can be polite. Here, Ali checked the actual number.",
  ],
  ["", "", ""],
  [
    "Before you send it, your friend notices the gate and sends a correction.",
    "Your friend double-checks the map despite your certainty.",
    "The playground gave your friend a concrete landmark to check.",
  ],
  [
    "Your friend confirms the pin. Everyone gets the same meeting point.",
    "That response can make the next correction harder. You thank your friend and update the invitation.",
    "People could already be at the wrong gate by then. You update the invitation before sending it.",
  ],
];
export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [clarified, setClarified] = useState(false);
  const step = answers.length;
  const retry = step === 1 && answers[0] !== 1 && !clarified;
  const scene = scenes[step];
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!step) return;
    heading.current?.focus({ preventScroll: true });
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 16)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [step, retry]);
  const reply = feedback[step - 1]?.[answers[step - 1]];
  return (
    <main className="cafe">
      <Jersey corrected={step >= 3} />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div key={retry ? "retry" : step} className="cafe-copy">
          <small>
            Lesson 17 &nbsp; / &nbsp;{" "}
            {step < 4
              ? "The print shop"
              : step === 4
                ? "What you learned"
                : step < 7
                  ? "Your turn"
                  : "Daily practice"}
          </small>
          <h1 ref={heading} tabIndex={-1}>
            {retry ? "“Yeah, looks fine.”" : scene.title}
          </h1>
          {retry ? (
            <>
              <p>
                Ali glances at the shirt. You’re about to approve it, but he
                hasn’t said the number out loud. He might have been looking at
                the design.
              </p>
              <h2>Give him another way to answer.</h2>
              <button onClick={() => setClarified(true)}>{opening[1]}</button>
            </>
          ) : (
            <>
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
                  <button
                    onClick={() => {
                      setAnswers([]);
                      setClarified(false);
                    }}
                  >
                    Replay
                  </button>
                  <Link href="/lessons/18">Lesson 18 →</Link>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}
