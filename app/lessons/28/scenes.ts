export const openings = [
  {
    ask: "Why do you always leave me the hard part?",
    reply: "Always? I stayed late last time. I need to leave by five today.",
    recap:
      "Your first message made Asha defend her track record. Asking about timing gave you something you could plan around.",
  },
  {
    ask: "What time do you need to leave?",
    reply: "Five at the latest. I can come early if that helps.",
    recap:
      "Your first question gave Asha room to explain her deadline. That made it easier to split the work.",
  },
  {
    ask: "Sure, I’ll do everything after five.",
    reply: "Thanks. I need to leave by five. Are you sure you can manage?",
    recap:
      "You offered to take everything on before checking your own limits. Naming your deadline helped you find a fairer split.",
  },
];
export const request = "Can I do setup instead of packing up today?";
export const reason =
  "I’m picking up my brother at 5:15. I can sort the spare books before I go.";
export const plan =
  "I’ll box the spares by 4:50 and send a photo. Can you fold the table?";
export function getScenes(first: number) {
  const opening = openings[first];
  return [
    {
      title: "Left with the boxes?",
      body:
        "You and Asha are running a neighbourhood book swap until five. Last time, packing took half an hour. You need to leave by 5:10. Asha texts, “" +
        request +
        "”",
      prompt: "What has Asha actually asked for?",
      choices: [
        "A way out of all the work.",
        "A swap from cleanup to setup.",
        "Permission to leave me with everything.",
      ],
      hints: [
        "She offered to set up. Stick to the words in her message.",
        "",
        "You’re worried about that outcome. What did she actually propose?",
      ],
    },
    {
      title: "Your first reply.",
      body: "Setup takes ten minutes. Cleanup took three times as long last time. You can feel yourself getting annoyed.",
      prompt: "What would you text back?",
      choices: openings.map((o) => o.ask),
    },
    {
      title: "A five o’clock deadline.",
      body:
        "Asha replies, “" +
        opening.reply +
        "” You’d also like to get out on time.",
      prompt: "What could she gain from switching?",
      choices: [
        "Leaving at five. That proves she planned to dump the work on me.",
        "Nothing. There’s no reason to ask.",
        "A predictable finish and possibly less work. I still don’t know why.",
      ],
      hints: [
        "A benefit can make a choice appealing. What evidence do you have about her intention?",
        "Which part of her day gets easier if she does setup?",
        "",
      ],
    },
    {
      title: "Two deadlines.",
      body: "You have ten minutes after closing. You could use them to fold the display table if the spare books were already boxed.",
      prompt: "How do you bring that up?",
      choices: [
        "“I need to go by 5:10 too. What’s happening at five, and what could we finish earlier?”",
        "“Just admit you hate packing.”",
        "“If you cared about the swap, you’d stay.”",
      ],
      hints: [
        "",
        "She may dislike packing, but you haven’t asked what limits her time.",
        "A deadline says very little about how much she cares.",
      ],
    },
    {
      title: "A family pickup.",
      body:
        "Asha writes, “" +
        reason +
        "” The books on display can stay on the hall shelves. Only the spare boxes and folding table need putting away.",
      prompt: "Which plan works for both of you?",
      choices: [
        "“Leave it all to me.”",
        "“Can you box the spares by 4:50 and send me a photo? I’ll fold the table at five.”",
        "“Let’s start packing together at five.”",
      ],
      hints: [
        "You have ten minutes for a half-hour job. How could you use Asha’s offer?",
        "",
        "That’s when Asha needs to leave.",
      ],
    },
    {
      title: "A photo at 4:48.",
      body: "Asha agreed to the split. Her photo shows all three spare boxes packed and labelled. The display table is still in use.",
      prompt: "What does the photo establish?",
      choices: [
        "She never wanted the easier shift.",
        "Her pickup story must be true.",
        "She finished the packing she agreed to.",
      ],
      hints: [
        "A photo can show what she did. Can it show every reason she had?",
        "The boxes tell you about the work. They can’t verify a pickup.",
        "",
      ],
    },
    {
      title: "What did she stand to gain?",
      body:
        opening.recap +
        " Asha could leave on time. You had just the table to fold. The photo showed she followed through.",
      prompt:
        "A benefit is a clue about what might matter to someone. It can’t prove their motive. Name your own needs, ask about theirs and judge the agreement by what each person actually does.",
      choices: ["Try it with a shared ride"],
    },
    {
      title: "“Can we leave earlier?”",
      body: "Your friend wants to share a cab at seven instead of eight. You suspect they want the cheaper fare. Leaving early would mean missing breakfast with your family.",
      prompt: "What could you ask before agreeing?",
      choices: [
        "“I’d like to stay for breakfast. Is it the fare, the arrival time or something else?”",
        "“Why does saving money always come first with you?”",
        "“Fine, I’ll skip breakfast.”",
      ],
      hints: [
        "",
        "The fare is one possibility. Give your friend space to explain.",
        "Before giving something up, find out what the earlier ride solves.",
      ],
    },
    {
      title: "Try it in your next negotiation.",
      body: "Your friend needs to collect a key by eight. You decide to travel separately so you can stay for breakfast. Asking one question changed the options.",
      prompt:
        "Write down what you want to gain or avoid. Turn one guess about the other person into a question, like “Would a later start make pickup easier?” Ask it, agree on a specific action and check what happened. Did you mistake a constraint for a character flaw?",
      choices: [],
    },
  ];
}
