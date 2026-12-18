export const rounds = [
  { music: "4:10", quiet: "4:25", result: "Music was 15 seconds faster." },
  { music: "4:20", quiet: "4:05", result: "Silence was 15 seconds faster." },
];

export function getScenes(musicFirst: boolean) {
  const first = rounds[musicFirst ? 0 : 1];
  const second = rounds[musicFirst ? 1 : 0];
  return [
    {
      title: "Six minutes faster.",
      body: "Last Sunday you folded the laundry in silence. It took 14 minutes. Today you put on a lively playlist and finished in eight. You’re about to send it to your sister.",
      prompt: "What can you tell her for sure?",
      choices: [
        "“This playlist saves six minutes.”",
        "“I played music today and finished six minutes sooner.”",
        "“You’ll fold faster too.”",
      ],
      hints: [
        "The timer shows the difference. What tells you the reason?",
        "",
        "You only have two Sundays from your own routine.",
      ],
    },
    {
      title: "What else changed?",
      body: "You remember last week’s pile of socks. Today your sister paired them before you started, and your basket was only half full.",
      prompt: "Could you have finished sooner in silence today?",
      choices: [
        "Yes. There was less to fold and the socks were sorted.",
        "No. The music started before I folded anything.",
        "There’s no chance the music helped.",
      ],
      hints: [
        "",
        "Starting first makes it possible for music to help. It doesn’t rule out a smaller load.",
        "The lighter load leaves the effect of music open.",
      ],
    },
    {
      title: "How might music help?",
      body: "Your sister says, “I like that song too. But how would it make you fold faster?”",
      prompt: "Which idea gives you something specific to look for?",
      choices: [
        "The song is popular.",
        "Fast music makes things faster.",
        "I might fold to the beat and pause less between shirts.",
      ],
      hints: [
        "Popularity doesn’t explain a change in your movements.",
        "What would actually change in the way you fold?",
        "",
      ],
    },
    {
      title: "Two piles, one timer.",
      body: "On the next laundry day, you have twenty similar T-shirts. You want to see whether music changes your folding time.",
      prompt: "How would you split the test?",
      choices: [
        "Five shirts with music, fifteen without.",
        "Ten shirts each, same fold and setup. Change only the music.",
        "Ask your sister to fold the quiet pile.",
      ],
      hints: [
        "A smaller pile helped create the puzzle. Keep the counts equal.",
        "",
        "That changes both the person and the music.",
      ],
    },
    {
      title: "Pick the first round.",
      body: "You’ll time both piles from the first shirt to the last. Next laundry day, you’ll repeat the comparison in reverse order in case you warm up as you go.",
      prompt: "How would you like to start?",
      choices: ["Start with the playlist", "Start in silence"],
    },
    {
      title: "One round down.",
      body:
        "Music took " +
        first.music +
        " and silence took " +
        first.quiet +
        ". " +
        first.result,
      prompt: "Is that enough to settle it?",
      choices: [
        "Yes. The faster option will always win.",
        "No. Try the same comparison in reverse order.",
      ],
      hints: [
        "One pile might have been easier, or the second pile might have felt easier after warming up.",
        "",
      ],
    },
    {
      title: "The result flipped.",
      body:
        "On the second day, music took " +
        second.music +
        " and silence took " +
        second.quiet +
        ". " +
        second.result +
        " Across both days, each averaged 4 minutes 15 seconds.",
      prompt:
        "You separated association from cause. Music and a quicker finish happened together on Sunday. Less laundry and help with the socks could explain it too. The equal piles showed no consistent speed advantage. You can still play music because you enjoy it.",
      choices: ["Try it with a reading habit"],
    },
    {
      title: "A new chair, more pages.",
      body: "You read twice as many pages this week after moving to a window seat. You also started a thriller and left your phone in another room.",
      prompt: "How could you check whether the seat helps?",
      choices: [
        "Alternate seats for similar 20-minute sessions with the same book and phone away.",
        "Compare the thriller by the window with a textbook at the desk.",
        "Count only the days you read more by the window.",
      ],
      hints: [
        "",
        "A page-turner and a textbook can demand different amounts of attention.",
        "Include slower days too. Otherwise the result is built into your selection.",
      ],
    },
    {
      title: "Test one small belief.",
      body: "The new story and fewer interruptions could both explain the extra pages. Changing just the seat gives you a clearer comparison.",
      prompt:
        "Pick a harmless “this helped me” belief today. Name two other things that changed. Write down how you think the habit helps and what you’ll measure. Compare a few similar days, changing one thing at a time. If results are mixed, leave the question open.",
      choices: [],
    },
  ];
}
