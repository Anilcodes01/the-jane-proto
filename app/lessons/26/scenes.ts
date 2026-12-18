export const labels = ["Possible", "Likely", "Verified"];

const feedback = [
  "“Possible” left room for a delay. The fresh departure report and twelve minutes of spare time gave you a reason to lean towards “likely”.",
  "“Likely” fit the live estimate. A delay later on doesn’t make that an unreasonable forecast.",
  "“Verified” went further than the tracker could. You could verify the departure, but arrival was still ahead.",
];

export function getScenes(first: number) {
  return [
    {
      title: "“Will she be here by six?”",
      body: "Your sister is coming home by train. Dad wants to time his walk to the station. At 5:20, the timetable shows a scheduled arrival of 5:45.",
      prompt: "What do you know so far?",
      choices: [
        "She’ll definitely arrive at 5:45.",
        "The timetable lists 5:45.",
        "Her train is running late.",
      ],
      hints: [
        "A timetable tells you the plan. What could you check about today’s journey?",
        "",
        "You haven’t seen a live update yet.",
      ],
    },
    {
      title: "One stop away.",
      body: "At 5:25 the tracker confirms the train has left the last stop. It estimates arrival at 5:48. Dad is waiting for your reply.",
      prompt: "How would you label “She’ll arrive by six” right now?",
      choices: labels,
    },
    {
      title: "Give Dad a reason.",
      body:
        "Your first call was “" +
        labels[first].toLowerCase() +
        "”. The tracker puts the train twelve minutes ahead of your deadline. It’s still on the move.",
      prompt: "Which message gives him the clearest picture?",
      choices: [
        "“I’m 97% sure.”",
        "“Who knows? Trains are unpredictable.”",
        "“Likely by six. The tracker says 5:48, but there could still be a hold-up.”",
      ],
      hints: [
        "Where did 97% come from? Give him the estimate you actually have.",
        "There’s useful information in the latest update. Share it along with what’s uncertain.",
        "",
      ],
    },
    {
      title: "“Should I leave now?”",
      body: "Dad’s walk takes ten minutes. You have time to check again at 5:35.",
      prompt: "What would make you revise your forecast?",
      choices: [
        "A new delay pushing the estimate past six.",
        "Dad saying he hopes she’s early.",
        "Reading the same timetable again.",
      ],
      hints: [
        "",
        "His preference affects the plan. It doesn’t move the train.",
        "What fresh information could change the expected arrival?",
      ],
    },
    {
      title: "Stopped outside the station.",
      body: "At 5:35 your sister texts, “We’re waiting for a signal.” The tracker now estimates 6:12.",
      prompt: "What do you tell Dad?",
      choices: [
        "“Still likely by six. I already checked.”",
        "“By six looks unlikely now. The estimate is 6:12. I’ll check again at 5:55.”",
        "“She’ll arrive at exactly 6:12.”",
      ],
      hints: [
        "The latest update changes the picture. Use it.",
        "",
        "The estimate changed once already. What can you offer to check next?",
      ],
    },
    {
      title: "“I’m on platform two.”",
      body: "At 5:55 you told Dad the estimate was holding. At 6:09 the board marks the train as arrived and your sister sends a photo from the platform.",
      prompt: "Which claim is verified now?",
      choices: [
        "She reached the station by six.",
        "Dad has found her.",
        "She’s at the station.",
      ],
      hints: [
        "She arrived after your original deadline.",
        "You haven’t heard whether they’ve met yet.",
        "",
      ],
    },
    {
      title: "Put a confidence level on a claim.",
      body:
        feedback[first] +
        " When the train stopped, “by six” became unlikely. Only after she got there could you confirm her arrival.",
      prompt:
        "Say what you expect, why, and what could change your mind. “Possible” leaves the question open. “Likely” means the evidence points that way. Save “verified” for something you’ve checked.",
      choices: ["Try it with a print order"],
    },
    {
      title: "Ready before lunch?",
      body: "A friend wants to pick up your event posters at noon. The shop says printing is done, but the posters still need trimming. There’s no finish time yet.",
      prompt: "What would you send?",
      choices: [
        "“Noon is possible. They still need trimming. I’ll call at 11:30 before you leave.”",
        "“Printing’s done. Pickup at noon is confirmed.”",
        "“There’s an 85% chance they’ll be ready.”",
      ],
      hints: [
        "",
        "The shop confirmed one step. What work remains?",
        "You don’t have a basis for that number. What could the shop check?",
      ],
    },
    {
      title: "Make five small forecasts.",
      body: "At 11:30 the shop confirms the trimmed posters are waiting at the counter. Now you can tell your friend they’re ready.",
      prompt:
        "This week, write down five everyday predictions with a deadline. Try “I’ll probably finish this chapter by nine because I have six pages left. A long call could change that.” Keep the original wording and record what happened. Where did you sound more certain than your evidence allowed?",
      choices: [],
    },
  ];
}
