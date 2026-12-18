export const reports = [
  {
    name: "City Guide",
    origin: "The editor credits the market’s Friday flyer.",
    trail: "From Friday’s flyer",
  },
  {
    name: "Weekend Picks",
    origin:
      "The listing was imported from City Guide, which used Friday’s flyer.",
    trail: "Via City Guide",
  },
  {
    name: "Leena’s message",
    origin:
      "Leena forwarded a screenshot of Weekend Picks. She hasn’t visited yet.",
    trail: "Via Weekend Picks",
  },
];

export function getScenes(first: number) {
  return [
    {
      title: "Where should we meet?",
      body: "It’s Sunday morning. You and Dad are meeting at the fruit market. City Guide, Weekend Picks and a message from Leena all say Rose Park. Dad is about to leave.",
      prompt: "What do you need to verify?",
      choices: [
        "Which listing has the most followers?",
        "Where are the stalls set up today?",
        "Where does the market usually happen?",
      ],
      hints: [
        "Popularity won’t tell Dad where to go.",
        "",
        "The regular location might have changed today.",
      ],
    },
    {
      title: "Three votes for Rose Park.",
      body: "Before sending Dad the pin, open one of the listings. Look for where its information came from.",
      prompt: "Which will you inspect first?",
      choices: reports.map((report) => report.name),
    },
    {
      title: reports[first].name,
      body: reports[first].origin,
      prompt:
        "After tracing all three, how many original reports support Rose Park?",
      choices: [
        "Three, because three people shared it.",
        "Two, because Leena knows us.",
        "One. They all lead back to the same flyer.",
      ],
      hints: [
        "Follow the credits. Could one mistake reach every listing?",
        "Leena sent a screenshot. What did she see herself?",
        "",
      ],
    },
    {
      title: "One flyer, three copies.",
      body: "Friday’s flyer may have been accurate when it was printed. You need a check that could catch a change since then.",
      prompt: "What would you do next?",
      choices: [
        "Call the fruit seller and ask where she’s standing now.",
        "Ask Dad to read Weekend Picks on his phone.",
        "Find a higher resolution copy of the flyer.",
      ],
      hints: [
        "",
        "A second phone still shows the same listing.",
        "A sharper image won’t make Friday’s information more current.",
      ],
    },
    {
      title: "“I’m at Mill Square.”",
      body: "Nila, the fruit seller, says, “I’m unloading here with the other stalls. We moved this morning after the rain. The grass at Rose Park was soaked.”",
      prompt: "Why does her call carry more weight today?",
      choices: [
        "She sounds certain.",
        "She’s describing the stalls she can see after the move.",
        "A phone call always beats a website.",
      ],
      hints: [
        "Someone reading the flyer could sound just as sure.",
        "",
        "Someone on the phone could also be reading Friday’s flyer. What did Nila observe?",
      ],
    },
    {
      title: "Dad’s waiting for the pin.",
      body: "Three listings say Rose Park. One person says Mill Square. You now know how both answers came about.",
      prompt: "What do you send?",
      choices: [
        "“Rose Park. Three against one.”",
        "“Let’s meet halfway between the two.”",
        "“Mill Square. Nila’s setting up there now. The listings used Friday’s flyer, before the rain.”",
      ],
      hints: [
        "The three listings could all share one outdated detail.",
        "A midpoint wouldn’t put either of you near the stalls. Which report accounts for the move?",
        "",
      ],
    },
    {
      title: "Prefer independent confirmation.",
      body:
        "You started with " +
        reports[first].name +
        ". All three paths led to Friday’s flyer. Nila had a different way of knowing. She could see the stalls, and the move explained why the old listings disagreed.",
      prompt:
        "Ask who first knew, who repeated it and when. Then ask yourself, “Could all these sources share the same mistake?” Look for a check that could catch it.",
      choices: ["Try it with a parcel"],
    },
    {
      title: "“Delivered at 11:05.”",
      body: "A shop email and a text both say your parcel arrived. Both were triggered by the same courier scan. Your building has a staffed reception desk.",
      prompt: "Which check gives you a separate source?",
      choices: [
        "Ask reception to look for your name and parcel number on the shelf.",
        "Refresh the courier tracking page.",
        "Ask someone to read the text again.",
      ],
      hints: [
        "",
        "The tracking page may show the same scan. Who could check the parcel itself?",
        "A second reader still has only one message.",
      ],
    },
    {
      title: "Trace one detail today.",
      body: "Reception finds the matching label. This time the separate check supports the original report. It gave you a chance to catch a mistake either way.",
      prompt:
        "Pick a public event you might attend. Trace the listed time back to its source, then ask the venue to check its own booking diary. Write down who knew first, who copied it and when. If both answers came from one poster, you still have one source.",
      choices: [],
    },
  ];
}
