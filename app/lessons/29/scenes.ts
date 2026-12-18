export const impressions = [
  "Five in a row",
  "Selected shots",
  "Can’t tell yet",
];
const reflections = [
  "The cuts made five baskets feel like a streak. Seeing the misses put those baskets back in order.",
  "You suspected a highlight reel. The practice record let you check that suspicion and see how often the shots went in.",
  "You held off on judging the streak. The full record supplied the number you needed.",
];

export const attempts = Array.from({ length: 25 }, (_, i) =>
  [2, 7, 11, 19, 24].includes(i + 1),
);
export const makes = attempts.filter(Boolean).length;

export function getScenes(first: number) {
  return [
    {
      title: "Five perfect shots.",
      body: "Your cousin sends you a basketball post over breakfast. Five cuts, five baskets from the corner. The caption reads “My new wrist trick”. Your cousin asks, “Should we try this tonight?”",
      prompt: "What did you actually see?",
      choices: [
        "The trick works every time.",
        "Five successful shots made it into the post.",
        "The player took exactly five shots.",
      ],
      hints: [
        "The post shows the shots that went in. What about the others?",
        "",
        "A cut can skip time. Do you know when the recording started and stopped?",
      ],
    },
    {
      title: "What’s your first read?",
      body: "The player wears the same green shirt in every clip. The court and camera angle look identical.",
      prompt: "What do you think happened?",
      choices: [
        "Those five went in back to back.",
        "They picked the best shots from practice.",
        "I can’t tell from the cuts.",
      ],
    },
    {
      title: "Between the cuts.",
      body: "You replay the post. After one basket, a bag on the sideline changes position. Time passed, but you can’t see what happened in the gap.",
      prompt: "What would you ask before judging the trick?",
      choices: [
        "How many likes did the post get?",
        "How expensive was the ball?",
        "How many shots did they try, and which ones were left out?",
      ],
      hints: [
        "Likes tell you how the post went down with viewers. What would tell you how the player did?",
        "A different ball might affect a shot, but you still need the attempt count.",
        "",
      ],
    },
    {
      title: "One more post.",
      body: "The player has also shared a slow-motion replay, a teammate’s repost and a continuous recording of the entire drill.",
      prompt: "Which would let you count the misses?",
      choices: [
        "The full drill from the first shot to the last.",
        "The slow-motion replay of the best shot.",
        "The teammate’s copy of the highlights.",
      ],
      hints: [
        "",
        "Slow motion adds detail to one basket. It can’t recover attempts outside the clip.",
        "The same edit leaves out the same shots.",
      ],
    },
    {
      title: "Twenty shots you didn’t see.",
      body: "You tally all 25 shots from the same corner. Attempts 2, 7, 11, 19 and 24 went in. The other twenty missed.",
      prompt: "What was the shooting percentage in this drill?",
      choices: [
        "100% because all five clips were makes.",
        "20% because five of the 25 attempts went in.",
        "25% because there were five makes and twenty misses.",
      ],
      hints: [
        "That counts only shots selected for the post.",
        "",
        "Divide the five makes by every attempt, including the makes.",
      ],
    },
    {
      title: "“So is the trick any good?”",
      body: "The player used the wrist trick throughout the drill. There’s no record of how they normally shoot from that corner.",
      prompt: "What would you tell your cousin?",
      choices: [
        "“Five baskets prove it helps.”",
        "“It’s a scam. They cut the misses.”",
        "“We can try it for fun. We’d need comparable shots without it to judge improvement.”",
      ],
      hints: [
        "What if they usually make ten out of 25?",
        "A highlight reel can be honest entertainment. What comparison is missing?",
        "",
      ],
    },
    {
      title: "Look at the cases you didn’t see.",
      body:
        reflections[first] +
        " That’s selection bias. The chance of appearing in the post depended on whether the shot went in.",
      prompt:
        "Five out of five described the edit. Five out of 25 described the drill. Before relying on a result, ask how many attempts there were, what got excluded and whether the conditions were comparable.",
      choices: ["Try it with a baking class"],
    },
    {
      title: "“Even beginners get this rise.”",
      body: "A baking class advertises three impressive before-and-after photos of first loaves. You’re thinking about joining. The page doesn’t say how many beginners enrolled.",
      prompt: "What would help you judge a typical student’s experience?",
      choices: [
        "Results for the whole class, including failed bakes, repeat attempts and people who stopped.",
        "A close-up of the tallest loaf.",
        "More photos chosen for the same advert.",
      ],
      hints: [
        "",
        "A close-up shows one result. Who else took the class?",
        "A larger collection of selected successes can still hide the failures.",
      ],
    },
    {
      title: "Check the next before-and-after.",
      body: "You find no class-wide results. You can like the bread and still say, “I don’t know how often beginners get that result.”",
      prompt:
        "Pick one public before-and-after post today. Write down what changed, how many attempts you can account for and which outcomes might be missing. Look for an uncut example or an independent comparison. If you can’t find one, leave the success rate open.",
      choices: [],
    },
  ];
}
