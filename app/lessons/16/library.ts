export const first = "I was by the library doors when the rain started.";
export const questions = [
  "Did someone in a yellow coat take my umbrella?",
  "What did you notice near the umbrella stand?",
  "Which way did the person who took it go?",
];
export const replies = [
  "Yellow? Maybe. I saw something bright by the door.",
  "A staff member was mopping. There was a bright yellow sign.",
  "I didn’t see anyone take it. I saw someone mopping.",
];
export const followups = [
  "Was the cleaner wearing yellow?",
  "What did you see directly?",
  "So someone moved my umbrella?",
];
export const details = [
  "I don’t recall their clothes. The wet floor sign was yellow.",
  "A yellow wet floor sign. I saw the stand beside the returns desk.",
  "I didn’t see anyone move it. The stand was near returns, beside a yellow sign.",
];
export function conversation(answers: number[]) {
  const [opening, , follow] = answers;
  const messages = [{ mine: false, text: first }];
  if (opening !== undefined)
    messages.push(
      { mine: true, text: questions[opening] },
      { mine: false, text: replies[opening] },
    );
  if (follow !== undefined)
    messages.push(
      { mine: true, text: followups[follow] },
      { mine: false, text: details[follow] },
    );
  return messages;
}
export function notes(ctx: CanvasRenderingContext2D, opening: number) {
  ctx.save();
  ctx.fillStyle = "#f7efd9";
  ctx.fillRect(0, 0, 720, 1100);
  ctx.fillStyle = "#223d35";
  ctx.font = "52px Georgia";
  ctx.fillText("Library notes", 184, 126);
  const entries = [
    [
      "MY QUESTION",
      ["Yellow coat?", "What did you notice?", "Which way did they go?"][
        opening
      ],
    ],
    ["ARUN SAW", "Yellow floor sign"],
    ["I CHECKED", "Stand by returns"],
    ["STILL UNKNOWN", "Who moved it"],
  ];
  entries.forEach(([label, text], i) => {
    const y = 245 + i * 205;
    ctx.fillStyle = "#98472f";
    ctx.font = "bold 29px Arial";
    ctx.fillText(label, 184, y);
    ctx.fillStyle = "#213e37";
    ctx.font = "italic 42px Georgia";
    ctx.fillText(text, 184, y + 68, 486);
    ctx.fillStyle = "#b2a591";
    ctx.fillRect(184, y + 98, 480, 2);
  });
  ctx.restore();
}
export const drills = [
  [
    "Why did you ignore my message?",
    "What happened after I sent the message?",
    "They can say whether they ever saw it.",
  ],
  [
    "Was the music too loud?",
    "How was the sound where you sat?",
    "They can describe volume, clarity or something else.",
  ],
  [
    "Who broke the zip?",
    "What did you notice about the zip?",
    "The zip might simply be stuck.",
  ],
  [
    "Did the coach seem annoyed?",
    "What did the coach say or do?",
    "Their account can come before a label for the coach’s mood.",
  ],
  [
    "Why did the bus leave early?",
    "What time did you see the bus leave?",
    "You can compare the time with the timetable afterwards.",
  ],
];
