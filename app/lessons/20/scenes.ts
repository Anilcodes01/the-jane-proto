export const opening =
  "The puncture’s fixed. I’m waiting for a brake cable. I’ll call you by four with an update.";
export const update =
  "The supplier pushed delivery back. I’ll call by five instead. Please wait for my call before coming over.";
export const cake =
  "Chocolate sounds good. We still need a headcount. I’ll ask the cousins by lunch.";
export const scenes = [
  {
    title: "Can I ride home today?",
    body: "Your bicycle is at the repair shop. Arun texts, “" + opening + "”",
    prompt: "Start your reply with what’s settled.",
    choices: [
      "I’ll pick it up at four.",
      "The puncture’s fixed.",
      "The bike’s ready.",
    ],
    hints: [
      "Four is the update time. Pickup is still open.",
      "",
      "Arun is still waiting for a part.",
    ],
  },
  {
    title: "Leave room for doubt.",
    body: "You’d like to cycle home, but you may need to catch the bus.",
    prompt: "What’s still open?",
    choices: [
      "It won’t be ready today.",
      "The cable will arrive by four.",
      "We don’t know yet if I can collect it today.",
    ],
    hints: [
      "A delay is possible. Arun hasn’t ruled out today.",
      "The call is due by four. The cable has no arrival time.",
      "",
    ],
  },
  {
    title: "Who’s calling whom?",
    body: "One detail could save you both a missed call.",
    prompt: "Add the next step Arun offered.",
    choices: [
      "You’ll call me by four with an update.",
      "I’ll call you later.",
      "You’ll fit the cable by four.",
    ],
    hints: [
      "",
      "Arun offered to call you. Keep the time in the message too.",
      "He promised an update. Finishing the repair depends on the cable.",
    ],
  },
  {
    title: "One last line.",
    body: "Read your draft back. Give Arun a chance to catch anything that’s changed.",
    prompt: "How do you finish?",
    choices: [
      "No reply needed.",
      "Have I got that right?",
      "If I don’t hear back, I’ll come at four.",
    ],
    hints: [
      "That closes the door on a useful correction.",
      "",
      "Silence doesn’t confirm a pickup time.",
    ],
  },
  {
    title: "“Actually, make that five.”",
    body: "Arun replies, “" + update + "”",
    prompt: "What do you send back?",
    choices: [
      "Great, see you at five.",
      "I’ll stick to four.",
      "Thanks. I’ll wait for your call by five before heading over.",
    ],
    hints: [
      "Five is the new call deadline. Pickup is still uncertain.",
      "The delivery delay changed the plan. Update the time.",
      "",
    ],
  },
  {
    title: "Close with a usable summary.",
    body: "You started with one finished repair and one missing part. Asking Arun to check your summary caught a change that could have left you waiting outside the shop.",
    prompt:
      "A good recap tells both people what’s settled, what’s open and who will do what by when. Invite a correction and update the plan when it comes. Silence alone doesn’t mean someone agreed.",
    choices: ["Try it with a family plan"],
  },
  {
    title: "A birthday cake for Dad.",
    body: "Your sister says, “" + cake + "”",
    prompt: "Which reply could you both act on?",
    choices: [
      "Chocolate it is. Size depends on numbers. You’ll ask the cousins by lunch. Right?",
      "You’ll order a large chocolate cake by lunch, then?",
      "Sounds good, we’ll sort it out.",
    ],
    hints: [
      "",
      "She offered to ask the cousins. Nobody has agreed to order yet.",
      "Who will check the numbers, and when?",
    ],
  },
  {
    title: "Four sentences before you go.",
    body: "You confirmed the flavour and left the size open until you know the numbers. After your next planning conversation, try this in your own words.",
    prompt:
      "“We agreed on ___. We’re still unsure about ___. ___ will ___ by ___. Did I miss anything?” Ask the other person to edit it. Count the details you understood differently. If nobody took the next step, ask who can do it.",
    choices: [],
  },
];
