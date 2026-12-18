export const shows = [
  { title: "Last Table", minutes: 22 },
  { title: "Roof Garden", minutes: 19 },
];
export function getScenes(first: number) {
  const pick = shows[first],
    backup = shows[1 - first];
  return [
    {
      title: "Still scrolling?",
      body: "It’s 8:30. You have a family call at nine and want to finish a short comedy first. Your roommate is asleep, so you need captions. Last night you spent the whole break browsing.",
      prompt: "What’s at stake tonight?",
      choices: [
        "Finding the best comedy on the entire app.",
        "Enjoying one episode before the call.",
        "Making a choice I’ll never regret.",
      ],
      hints: [
        "How much of your break would that search use?",
        "",
        "You can always watch something else tomorrow. What do you want tonight?",
      ],
    },
    {
      title: "Decide when to stop.",
      body: "You already have two comedies saved. You want a few minutes to spare before calling home.",
      prompt: "What rule will you use before you open the list?",
      choices: [
        "Check both for captions and a runtime under 25 minutes. Pick one within two minutes.",
        "Keep reading reviews until I feel completely sure.",
        "Start the first suggestion without checking it.",
      ],
      hints: [
        "",
        "There’s always another review. What would tell you that you have enough information?",
        "A quick check could save you starting something you can’t follow on mute.",
      ],
    },
    {
      title: "Both fit.",
      body: "At 8:31, the app lists captions for both. Last Table is a 22-minute café comedy. Roof Garden follows two neighbours for 19 minutes.",
      prompt: "Which one sounds good tonight?",
      choices: shows.map((show) => "Play " + show.title),
    },
    {
      title: "One more recommendation.",
      body:
        "You tap " +
        pick.title +
        ". Before it starts, a banner appears. “Trending tonight · 98% liked this.” It’s a third comedy you haven’t checked.",
      prompt: "Is there a reason to reopen your choice?",
      choices: [
        "Yes. I should compare all three ratings.",
        "Yes. I might find an even better one.",
        "No. My pick meets both requirements. Start it.",
      ],
      hints: [
        "Your rule covered time and captions. Did either change?",
        "That possibility will always be there. What would actually make your choice unsuitable?",
        "",
      ],
    },
    {
      title: "The room is quiet.",
      body:
        "You can see the actors talking, but no captions appear. You open the player settings for " +
        pick.title +
        ". It says “Captions unavailable for this episode.”",
      prompt: "Does your stopping rule still hold?",
      choices: [
        "Stick with it. I’ve already decided.",
        "Switch to " + backup.title + " and check that the captions work.",
        "Start browsing the whole catalogue again.",
      ],
      hints: [
        "Captions were essential. You’ve just learned something that changes the decision.",
        "",
        "You already checked a backup. What’s the smallest step that could solve this?",
      ],
    },
    {
      title: "The first line appears.",
      body:
        "It’s 8:32. " +
        backup.title +
        " is playing with captions. It runs for " +
        backup.minutes +
        " minutes, so you’ll finish by 8:" +
        (32 + backup.minutes) +
        ". You catch yourself reaching for the reviews.",
      prompt: "What would another review change?",
      choices: [
        "Nothing I need to decide right now. Keep watching.",
        "I need to know whether everyone liked the ending.",
        "I should check the top ten before settling in.",
      ],
      hints: [
        "",
        "Would a stranger’s opinion change your time limit or need for captions?",
        "You’ve got a comedy you can follow and enough time to finish. What’s still missing?",
      ],
    },
    {
      title: "Set a stopping rule.",
      body:
        "You picked " +
        pick.title +
        " and ignored a tempting recommendation. When the captions failed, you switched to " +
        backup.title +
        ". The recommendation offered more options. The missing captions changed whether you could watch.",
      prompt:
        "Before searching, decide what matters, how much checking is enough and what would make you reconsider. Once those checks pass, act. Give bigger decisions more time and always complete required safety or professional checks.",
      choices: ["Try it with a meeting place"],
    },
    {
      title: "A walk with a friend.",
      body: "You agreed to meet at the park’s east gate at ten. You’ve both checked the route and can get there on time.",
      prompt: "Which update is worth changing the plan for?",
      choices: [
        "A photo of a prettier entrance.",
        "A friend saying the west gate is their favourite.",
        "A park notice saying the east gate is closed until noon.",
      ],
      hints: [
        "A nicer view doesn’t stop you meeting as planned.",
        "A preference alone doesn’t make the meeting point unusable.",
        "",
      ],
    },
    {
      title: "Give yourself a finish line.",
      body: "The closure changes the plan. You confirm the west gate is open and agree on it together. You can stop comparing entrances.",
      prompt:
        "Try this today with one easy-to-reverse choice. Fill in “I’ll check ___ for ___ minutes. I’ll decide once ___ and reopen only if ___.” Afterwards, ask whether another search would have changed your action or just made you feel more certain.",
      choices: [],
    },
  ];
}
