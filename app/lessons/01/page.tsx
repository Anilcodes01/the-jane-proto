"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import "./cafe.css";

const Cafe = dynamic(() => import("./cafe-scene"), { ssr: false });
const replies = [
  "Why are you ignoring me?",
  "Are you still coming?",
  "I’m inside. Where are you?",
];
const feedback = [
  "“Ignoring” assumes she chose to leave you waiting. Try asking where she is first.",
  "You checked her plans. Asking where she is would also help you find each other.",
  "You shared your location and asked for hers. That gave Maya room to explain.",
];

export default function LessonOne() {
  const [fact, setFact] = useState<number | null>(null);
  const [reply, setReply] = useState<number | null>(null);
  const [reflection, setReflection] = useState<number | null>(null);
  const [practice, setPractice] = useState<number | null>(null);
  const [practising, setPractising] = useState(false);
  const stage =
    fact === null
      ? 0
      : reply === null
        ? 1
        : reflection === null
          ? 2
          : !practising
            ? 3
            : practice === null
              ? 4
              : 5;
  const copy = useRef<HTMLDivElement>(null);
  const previous = useRef(stage);
  useEffect(() => {
    if (previous.current === stage) return;
    previous.current = stage;
    const heading = copy.current?.querySelector("h1");
    if (!heading) return;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    if (heading.getBoundingClientRect().top < 16) {
      heading.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }, [stage]);
  return (
    <main className="cafe">
      <Cafe message={reply === null ? null : replies[reply]} />
      <Link className="cafe-back" href="/#workbook">
        ← Workbook
      </Link>
      <section>
        <div ref={copy} key={stage} className="cafe-copy">
          <small>
            Lesson 01 &nbsp; / &nbsp;{" "}
            {
              [
                "The café",
                "The café",
                "Maya’s reply",
                "What you learned",
                "Your turn",
                "Daily practice",
              ][stage]
            }
          </small>
          {stage === 0 ? (
            <>
              <h1>Ten past three.</h1>
              <p>
                You agreed to meet Maya at three. You texted, “I’m here. Got us
                a table.” The chat still ends with “Read 3:02.”
              </p>
              <h2>What do you know for sure?</h2>
              {[
                "Maya is ignoring me.",
                "There’s no reply in the chat.",
                "She’s running late.",
              ].map((text, i) => (
                <button key={text} onClick={() => setFact(i)}>
                  {text}
                </button>
              ))}
            </>
          ) : stage === 1 ? (
            <>
              <h1>What do you send?</h1>
              <p>
                {
                  [
                    "Ignoring you would be a choice. The read receipt can’t tell you her intentions.",
                    "Right. You can see there’s no reply. You still don’t know why.",
                    "You haven’t seen her yet. Could she already be nearby?",
                  ][fact!]
                }
              </p>
              {replies.map((text, i) => (
                <button key={text} onClick={() => setReply(i)}>
                  “{text}”
                </button>
              ))}
            </>
          ) : stage === 2 ? (
            <>
              <h1>She’s outside.</h1>
              <p>
                Maya replies, “I’m on the terrace! I thought we said outside.”
              </p>
              <p>{feedback[reply!]}</p>
              <h2>Looking back, what’s still a guess?</h2>
              {[
                "Maya said she was on the terrace.",
                "Maya had been there since three.",
                "My message was marked as read.",
              ].map((text, i) => (
                <button key={text} onClick={() => setReflection(i)}>
                  {text}
                </button>
              ))}
            </>
          ) : stage === 3 ? (
            <>
              <h1>Separate a fact from a story.</h1>
              <p>
                {
                  [
                    "You can check Maya’s exact words in the chat. She told you where she was, but never said when she arrived.",
                    "You caught it. Maya told you where she was. She never said when she arrived.",
                    "You can see the read receipt on your phone. What you can’t see is when Maya arrived.",
                  ][reflection!]
                }
              </p>
              <p>
                A fact is something you can check. A story is the explanation
                you add. “No reply” was visible. “She’s ignoring me” was one
                possible story.
              </p>
              <p>
                Before acting on a guess, try a second explanation. Maybe you’re
                both waiting in different places. What question would help you
                tell?
              </p>
              <button onClick={() => setPractising(true)}>
                Try it in another situation
              </button>
            </>
          ) : stage === 4 ? (
            <>
              <h1>A friend walks past.</h1>
              <p>
                On your way home, you wave to a friend across the street. They
                keep walking. Yesterday you had a disagreement, and your first
                thought is, “They’re still upset.”
              </p>
              <h2>What would you say later?</h2>
              {[
                "Are you still upset about yesterday?",
                "Why did you ignore me earlier?",
                "I waved across the street. Did you see me?",
              ].map((text, i) => (
                <button key={text} onClick={() => setPractice(i)}>
                  “{text}”
                </button>
              ))}
            </>
          ) : (
            <>
              <h1>Did they see you?</h1>
              <p>
                {
                  [
                    "It’s fair to ask about yesterday. But “still upset” assumes you know how they felt. First check whether they saw you wave.",
                    "“Ignore” suggests they saw you and chose to walk on. All you saw was that they kept walking.",
                    "You described your wave and checked whether they saw it. That leaves room for an answer you didn’t expect.",
                  ][practice!]
                }
              </p>
              <p>
                They might have missed your wave. Even if they saw it, you’d
                still need to ask how they feel about yesterday.
              </p>
              <h2>Try this once today.</h2>
              <p>
                When you catch yourself guessing what someone meant, finish
                these sentences. “I noticed ___. I assumed ___. Another
                possibility is ___.” Then ask one question they can answer
                without defending themselves.
              </p>
              <nav>
                <button
                  onClick={() => {
                    setFact(null);
                    setReply(null);
                    setPractice(null);
                    setPractising(false);
                    setReflection(null);
                  }}
                >
                  Replay
                </button>
                <Link href="/lessons/02">Lesson 02 →</Link>
              </nav>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
