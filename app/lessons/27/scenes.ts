export const trials = [
  {
    factor: "Steeping time",
    cup: "1 bag · 4 min",
    plan: "Keep one bag in each cup. Give B four minutes.",
    results: ["B", "B", "B"],
    verdict: "I preferred four minutes in these three tastings.",
    takeaway:
      "You chose the longer brew three times. Four minutes is a reasonable choice for your next cup. A different tea or a different person might give a different result.",
  },
  {
    factor: "Number of bags",
    cup: "2 bags · 2 min",
    plan: "Steep both for two minutes. Give B two bags.",
    results: ["B", "A", "Tie"],
    verdict: "I haven’t found a consistent preference for two bags.",
    takeaway:
      "Each version won once and you called one a tie. There’s no clear winner yet. You can stick with one bag for now without claiming both recipes taste the same.",
  },
];

export function getScenes(first: number) {
  const trial = trials[first];
  return [
    {
      title: "“How did I make that?”",
      body: "Yesterday’s tea was just right. You usually use one bag for two minutes. Yesterday you used two bags and forgot the timer until four minutes had passed.",
      prompt: "What can you say with confidence?",
      choices: [
        "Four minutes made it better.",
        "I liked the cup I made with two changes.",
        "The extra bag did it.",
      ],
      hints: [
        "The tea also had an extra bag. Could that have mattered?",
        "",
        "You also left it to steep longer. How could you separate those changes?",
      ],
    },
    {
      title: "Pick one thing to test.",
      body: "You’ve got a quiet morning and two matching mugs. You want a recipe you’ll enjoy making again.",
      prompt: "Which change are you curious about?",
      choices: trials.map((t) => t.factor),
    },
    {
      title: "Set up the second cup.",
      body:
        "Your test is about " +
        trial.factor.toLowerCase() +
        ". Cup A is your usual one bag for two minutes. Both mugs get 200 ml from the same kettle and the same type of tea.",
      prompt: "How will you make cup B?",
      choices: [
        "Two bags for four minutes.",
        first === 0
          ? "One bag for two minutes in half the water."
          : "Two bags for three minutes.",
        trial.plan,
      ],
      hints: [
        "That repeats yesterday’s puzzle. Change only the factor you picked.",
        first === 0
          ? "That tests the amount of water. Keep the water equal and change the time."
          : "That changes time as well as the number of bags.",
        "",
      ],
    },
    {
      title: "Before the first sip.",
      body:
        "Cup A is your usual brew. Cup B is " +
        trial.cup +
        ". You’ll taste both at the same temperature, without milk or sugar.",
      prompt: "What will you record each morning?",
      choices: [
        "Which cup I prefer, including a tie if I can’t tell.",
        "Which cup looks darker.",
        "Only the mornings when I prefer B.",
      ],
      hints: [
        "",
        "Colour is easy to compare, but you’re choosing a drink by taste.",
        "Keep every result, even if it surprises you.",
      ],
    },
    {
      title: "Cup B wins today.",
      body: "In this simulated tasting, you like B a little more. You also notice you tasted it first.",
      prompt: "How would you check whether that holds up?",
      choices: [
        "Declare B the best recipe.",
        "Repeat on two more mornings with the same recipes. Vary which cup I taste first.",
        "Add milk to B tomorrow.",
      ],
      hints: [
        "One morning gives you a clue. What might happen on another day?",
        "",
        "Adding milk to just one cup introduces another difference.",
      ],
    },
    {
      title: "After three mornings.",
      body:
        "Your notes show " +
        trial.results.join(", then ") +
        ". You used the same mugs and tea throughout, but you knew which recipe you were tasting.",
      prompt: "What belongs in your notes?",
      choices: [
        "Everyone should make tea this way.",
        trial.verdict,
        "I’ve proved what made yesterday’s cup perfect.",
      ],
      hints: [
        "These are your preferences over three mornings.",
        "",
        "Yesterday’s cup combined two changes. You tested just one against your usual recipe.",
      ],
    },
    {
      title: "Test one variable at a time.",
      body: trial.takeaway,
      prompt:
        "You kept a familiar starting point, changed one thing and decided how to judge it before seeing the result. Knowing which cup was which could still have shaped your expectations. What else might have influenced your choice?",
      choices: ["Try it with study notifications"],
    },
    {
      title: "“I focus better on silent.”",
      body: "You want to know whether muting notifications helps you remember what you read. You have twenty minutes each afternoon.",
      prompt: "Which comparison would help?",
      choices: [
        "Read similar passages for twenty minutes at the same desk. Alternate alerts on and off and use the same kind of recall quiz.",
        "Study in a quiet room with alerts off and a busy café with alerts on.",
        "Mute alerts and double the reading time.",
      ],
      hints: [
        "",
        "Changing rooms adds background noise to the comparison.",
        "Extra study time could explain a higher score.",
      ],
    },
    {
      title: "Keep a short record.",
      body: "On the muted day you remembered eight facts. With alerts on you remembered six, but you’d slept badly that night. Sleep could explain some of the difference.",
      prompt:
        "This week, repeat the comparison on similar days. Record the alert setting, quiz score, sleep and interruptions. If the pattern stays mixed, write “still unclear”. Keep the experiment to your own routine.",
      choices: [],
    },
  ];
}
