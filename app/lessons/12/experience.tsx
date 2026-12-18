"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { karaoke } from "./screen";
import "../01/cafe.css";

const Room = dynamic(() => import("../08/living-room"), { ssr: false });

const titles = [
  "The music’s gone quiet.",
  "Just before it stopped.",
  "A message flashed up.",
  "Check your understanding.",
  "Try one change.",
  "Move from broad to specific.",
  "A parcel that never came.",
  "Try it today.",
];
const prompts = [
  "You walk in halfway through family karaoke night. Your brother Dev says, “The TV’s broken.” The song timer is moving, but you can’t hear anything.",
  "Which question would help you put the events in order?",
  "Dev mentioned a message. What single detail could you check together?",
  "Dev opens Sound output. There’s a tick next to Blue headphones. How do you sum up what happened?",
  "Dev agrees to try the TV speakers. Leave the other settings alone so you can tell what made a difference.",
  "The first song worked. Between songs, Dev turned on his headphones. That sequence made the TV’s output worth checking. Saying it back gave Dev a chance to correct you.",
  "A friend says a parcel never arrived. You ask what happened. “I got a delivery notification, then checked the front door. Nothing.”",
  "Ask a willing friend to invent a small everyday mix-up. Start with “What happened?” Let them finish, then ask what happened just before or after the key moment.",
];
const choices = [
  [
    "“Did you mute it?”",
    "“Can you walk me through what happened?”",
    "“Why did you change the settings?”",
  ],
  [
    "“What happened between the songs?”",
    "“Was the TV expensive?”",
    "“Did you pause it, mute it or disconnect something?”",
  ],
  [
    "“Did the internet go down?”",
    "“Which song was it?”",
    "“Which device is selected under Sound output?”",
  ],
  [
    "“You connected the headphones on purpose.”",
    "“The sound stopped after the headphones came on. They’re selected now. Have I got that right?”",
    "“So the speakers have failed?”",
  ],
  ["Switch to TV speakers ♪", "Continue without audio"],
  ["Practise with a different problem"],
  [
    "“Did the driver go to the wrong building?”",
    "“What delivery location does the notification list?”",
    "“Why weren’t you at home?”",
  ],
];
const replies = [
  [
    "“I checked mute. It’s off. The first song sounded fine, then we lost sound on the next one.”",
    "“We sang the first song. I went to pick another one, and when it started, we couldn’t hear it.”",
    "“I didn’t touch the settings. The first song worked. The next one was silent.”",
  ],
  [
    "“I turned on my blue headphones to check the battery. A message flashed on the TV. Then the next song started.”",
    "“I don’t know. I did turn my headphones on between songs. A message popped up on the TV.”",
    "“Hang on, one at a time. I turned on my headphones, then a message came up on the TV.”",
  ],
  [
    "“The song’s still streaming. Let’s check where the sound’s going.”",
    "“Same playlist as usual. Let’s check where the sound’s going.”",
    "“Let’s have a look.”",
  ],
  [
    "“I only meant to check their battery. I didn’t choose them on the TV.”",
    "“Yes. I didn’t realise the TV had switched over.”",
    "“We haven’t tried the speakers again yet. Can we test them?”",
  ],
  ["The next verse comes through the TV. Dev picks up the microphone again."],
  [],
  [
    "“I don’t know. Let me check the notification. Oh, it says reception.”",
    "“It says reception! I only checked my door.”",
    "“I was home. Wait, the notification says reception.”",
  ],
];
function playNotes() {
  if (!window.AudioContext) return;
  const audio = new AudioContext();
  const start = audio.currentTime;
  [293.66, 369.99, 440, 587.33].forEach((frequency, i) => {
    const tone = audio.createOscillator(),
      gain = audio.createGain(),
      at = start + i * 0.16;
    tone.frequency.value = frequency;
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(0.055, at + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.56);
    tone.connect(gain).connect(audio.destination);
    if (i === 3) tone.onended = () => void audio.close();
    tone.start(at);
    tone.stop(at + 0.57);
  });
}
export default function Experience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!step) return;
    heading.current?.focus({ preventScroll: true });
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 16)
      heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [step]);
  const reply = replies[step - 1]?.[step === 5 ? 0 : answers[step - 1]];
  return (
    <main className="cafe">
      <Room
        other={step >= 3}
        step={step}
        paint={karaoke}
        description={
          step < 3
            ? "A song is playing on the TV."
            : step < 5
              ? "Sound output is set to Blue headphones."
              : "Karaoke is playing through the TV speakers."
        }
      />
      <Link className="cafe-back" href="/">
        ← Workbook
      </Link>
      <section>
        <div className="cafe-copy" key={step}>
          <small>
            Lesson 12 &nbsp; / &nbsp;{" "}
            {step < 5
              ? "Karaoke night"
              : step === 5
                ? "What you learned"
                : step === 6
                  ? "Your turn"
                  : "Daily practice"}
          </small>
          <h1 ref={heading} tabIndex={-1}>
            {titles[step]}
          </h1>
          {reply && <p>{reply}</p>}
          {step === 7 && (
            <p>
              Reception is the next place to check. You still need to confirm
              the parcel is there.
            </p>
          )}
          <p>{prompts[step]}</p>
          {step === 4 && <p>Switching plays a short sound.</p>}
          {step === 5 && (
            <p>
              {answers[2] === 2
                ? "The TV message gave you a reason to check the output."
                : "The useful question came from the message Dev mentioned. Which device was selected?"}{" "}
              Ask one thing at a time. Each answer should help you choose the
              next question.
            </p>
          )}
          {step === 6 && <h2>Which detail would you check next?</h2>}
          {step === 7 && (
            <p>
              Pick one detail they mentioned and ask about it. Finish with
              “Here’s what I understood. What did I miss?” If their answer
              changes your theory, change your next question too.
            </p>
          )}
          {choices[step]?.map((text, i) => (
            <button
              key={text}
              onClick={() => {
                setAnswers([...answers, i]);
                if (step === 4 && i === 0) playNotes();
              }}
            >
              {text}
            </button>
          ))}
          {step === 7 && (
            <nav>
              <button onClick={() => setAnswers([])}>Replay</button>
              <Link href="/lessons/13">Lesson 13 →</Link>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
