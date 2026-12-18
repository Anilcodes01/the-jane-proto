const reflections = [
  "You pictured a person. The later frame supports that guess, but the blur alone couldn’t tell you who was there.",
  "You pictured a cat, a good starting guess given the earlier clips. The later frame gave you a reason to change your mind.",
  "You held off on guessing. The earlier clips gave you a starting point, and the later frame helped you settle this case.",
];

export function getScenes(guess: number) {
  return [
    {
      title: "A shadow at 5:42.",
      body: "Over breakfast, you check an alert from the porch camera. Something dark filled the frame just before sunrise. Your brother asks, “Was someone at the door?”",
      prompt: "What did the camera actually capture in this frame?",
      choices: [
        "Someone walking up to the door.",
        "A dark shape close to the lens.",
        "A cat jumping onto the wall.",
      ],
      hints: [
        "Can you make out a face or a footstep in that still?",
        "",
        "A cat could make that shape. Can you see enough to identify one?",
      ],
    },
    {
      title: "Your first impression.",
      body: "The shape looks huge. Your brother thinks it might be someone’s coat. A cat often walks along the ledge beside the camera.",
      prompt: "What comes to mind first?",
      choices: [
        "Someone passed the camera.",
        "It was probably the cat.",
        "I can’t lean either way yet.",
      ],
    },
    {
      title: "What usually sets it off?",
      body: "Before replying, you open the camera history. There are dozens of clips from different times of day.",
      prompt: "Which group gives you the fairest starting point?",
      choices: [
        "The most dramatic clips your neighbours shared.",
        "All the midday alerts when deliveries arrive.",
        "Recent alerts from this porch around dawn.",
      ],
      hints: [
        "People tend to share the unusual clips. What gets left out?",
        "Midday deliveries could skew your guess about dawn.",
        "",
      ],
    },
    {
      title: "Eight out of ten.",
      body: "You review the last ten dawn alerts from this camera. Eight show a cat, one shows a person and one shows a branch brushing the lens.",
      prompt: "What would you tell your brother so far?",
      choices: [
        "“Probably the cat, but I’ll check this clip.”",
        "“It’s definitely the cat.”",
        "“That shadow is too big to be a cat.”",
      ],
      hints: [
        "",
        "The history includes other causes. Which one happened today is still open.",
        "Even a small object can fill the frame close to a lens.",
      ],
    },
    {
      title: "How much does size tell you?",
      body: "You notice that both a passing sleeve and the cat’s tail filled the screen in older clips. Today’s preview is just as dark.",
      prompt: "What would help you tell them apart?",
      choices: [
        "Zoom in on the same dark patch.",
        "Look a few seconds later, when the shape has moved away.",
        "Count the old cat clips again.",
      ],
      hints: [
        "A larger blur would still fit both explanations.",
        "",
        "The old clips tell you what usually happens. You need a detail from today.",
      ],
    },
    {
      title: "Three seconds later.",
      body: "A hand sets a folded newspaper on the mat. You check the doorstep and find today’s paper there.",
      prompt: "What can you say now?",
      choices: [
        "“Still the cat. Eight out of ten.”",
        "“I know exactly who it was.”",
        "“Someone left the paper. I couldn’t see their face.”",
      ],
      hints: [
        "The hand and the paper tell you more about this visit than the earlier count.",
        "The frame shows what happened. It doesn’t identify the person.",
        "",
      ],
    },
    {
      title: "Start with ordinary probabilities.",
      body: reflections[guess],
      prompt:
        "How often something happens in similar situations is its base rate. Here, the cat was a sensible first guess. A big shadow fit several causes, but a hand putting down a paper strongly favoured one. Let that kind of detail change your answer.",
      choices: ["Try it with a favourite song"],
    },
    {
      title: "“How did you know?”",
      body: "You’re humming a song when your friend sends you that exact track. It feels like they read your mind. You both listen to the same playlist every morning.",
      prompt:
        "What would you check before calling it an incredible coincidence?",
      choices: [
        "How often that song comes up for both of you.",
        "How many songs exist in the world.",
        "How surprised you felt when it arrived.",
      ],
      hints: [
        "",
        "You both hear a much smaller selection. Which songs do you actually play?",
        "A coincidence can feel striking even when it has plenty of chances to happen.",
      ],
    },
    {
      title: "Is it rare, or just vivid?",
      body: "The song opened your shared playlist four mornings this week. You’ve both had plenty of chances to hear it. You still don’t know what made your friend send it today.",
      prompt:
        "Today, note three things that surprise you. For each, write one everyday explanation before an unusual one. Check one against your own records. Ask what clue would change your mind, and avoid using a group average to judge a person.",
      choices: [],
    },
  ];
}
