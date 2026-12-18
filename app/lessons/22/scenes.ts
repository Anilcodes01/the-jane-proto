const reflections = [
  "You felt sure the library had missed the return. The copy number gave you a reason to change your mind.",
  "You leaned towards a library error. Checking the copy number helped you catch a mix-up before sending a complaint.",
  "You left room for doubt. Checking the copy number turned that doubt into a useful next step.",
];

export function getScenes(confidence: number) {
  return [
    {
      title: "“But I returned it.”",
      body: "Over breakfast you get an overdue notice for The Last Ferry, copy 418. You remember scanning a blue book at the library kiosk on Saturday. You borrowed two books that week, both blue.",
      prompt: "What’s your first explanation, in a form you can check?",
      choices: [
        "The library always gets things wrong.",
        "I returned copy 418 on Saturday and the library missed it.",
        "That kiosk is useless.",
      ],
      hints: [
        "One return can tell you about this book. Narrow the claim.",
        "",
        "What exactly do you believe happened to copy 418?",
      ],
    },
    {
      title: "You remember the beep.",
      body: "You can picture the cover sliding under the scanner. You even have a return slip in your inbox.",
      prompt: "How sure are you that the library missed this return?",
      choices: ["Almost certain.", "It seems likely.", "I’m still unsure."],
    },
    {
      title: "Before you open the slip.",
      body: "You start typing, “I returned this on Saturday.” Pause for a moment.",
      prompt: "Which finding would weaken your explanation most?",
      choices: [
        "The slip is dated Saturday.",
        "The kiosk sent you a receipt.",
        "The only book on the slip has a different copy number.",
      ],
      hints: [
        "The date fits your memory. Would it tell you which book you scanned?",
        "A receipt confirms a return. Either blue book could explain it.",
        "",
      ],
    },
    {
      title: "One detail to compare.",
      body: "The notice lists copy 418. Saturday’s email says “1 item returned”.",
      prompt: "What will you check before sending your message?",
      choices: [
        "Compare the copy number on the slip with 418.",
        "Look for a blue cover in the catalogue.",
        "Check whether the library was open on Saturday.",
      ],
      hints: [
        "",
        "Both covers were blue. What would distinguish the two books?",
        "An open library fits either explanation. Check the individual item.",
      ],
    },
    {
      title: "Copy 481.",
      body: "The slip lists The Quiet Harbour, copy 481. The overdue notice is for The Last Ferry, copy 418.",
      prompt: "What does that change?",
      choices: [
        "The library definitely lost my book.",
        "I remember a real return, but this slip is for my other book.",
        "That proves I never returned 418.",
      ],
      hints: [
        "The slip gives no record of the library receiving 418.",
        "",
        "This slip covers one visit. It can’t rule out every other return.",
      ],
    },
    {
      title: "Still in the tote.",
      body: "You check the bag you took to the library. Under a folded jumper is The Last Ferry. The label inside reads 418.",
      prompt: "What do you do with the draft?",
      choices: [
        "Send it anyway. I remember the beep.",
        "Request every kiosk log from Saturday.",
        "Delete it and put copy 418 by the door to return today.",
      ],
      hints: [
        "The beep fits the return of 481. You’re holding 418.",
        "You have enough evidence to decide what to do next.",
        "",
      ],
    },
    {
      title: "Try to prove yourself wrong.",
      body:
        reflections[confidence] +
        " The beep, the blue cover and the date all fit your story. They also fit the other book.",
      prompt:
        "State your best explanation. Ask, “What would I expect to see if I’m wrong?” Look for that clue as carefully as you looked for support. Then say what you still believe and why.",
      choices: ["Try it with a missing invitation"],
    },
    {
      title: "“I sent you the invite.”",
      body: "A friend can’t find your picnic invitation. You’re sure you sent it to their current address. You know they changed email accounts last month.",
      prompt: "What could show you’re mistaken?",
      choices: [
        "Open the sent message and compare the recipient with their current address.",
        "Read the picnic date back to them.",
        "Check that the invitation appears in Sent.",
      ],
      hints: [
        "",
        "The date doesn’t tell you where the invite went.",
        "A message sent to an old address would appear there too.",
      ],
    },
    {
      title: "This time, you were right.",
      body: "The addresses match. You can keep your conclusion that you sent it to the current address. Whether it arrived is still open. You offer to share the details by text.",
      prompt:
        "Today, pick one small conclusion you feel sure about. Write “I think ___ because ___. I’d reconsider if ___.” Do one fair check. Record what you found and whether you kept or changed your view. Give yourself credit for checking either way.",
      choices: [],
    },
  ];
}
