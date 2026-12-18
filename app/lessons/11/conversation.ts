export const first = "Leave me off the badminton booking this Sunday.";
export const openings = [
  "Did you get bored of playing?",
  "I’m sorting the booking. Want to tell me what’s up?",
  "Was it the new doubles partner?",
];
export const replies = [
  "No, I still love playing.",
  "I’ve started taking my dad to the market on Sundays…",
  "No, Riya’s great. Why?",
];
const repair =
  "Sorry, I jumped ahead. I’m sorting the booking. What’s changed, if you feel like sharing?";
export const choices = [
  openings,
  [
    "Let Arun finish.",
    "So you’re out every Sunday?",
    "Should I book Saturday instead?",
  ],
  [
    "Why can’t someone else take him?",
    "What time would work for you?",
    "Shall I take you off the team?",
  ],
  [
    "I’ll tell everyone you’ve quit.",
    "I’ll book ten every Sunday.",
    "Skip this week and check with you about next week at ten. Right?",
  ],
];
const continuation = [
  "We’re back by nine. It’s the eight o’clock start I can’t make.",
  "Hang on, I didn’t say that. I’m back by nine. Eight is just too early.",
  "Saturday’s tricky. I’m home by nine on Sundays. Eight is the problem.",
];
const timing = [
  "I like going with him. Ten might work next week. I’ll need to check.",
  "Maybe ten next week? I’ll have to check first.",
  "I want to keep playing! Ten might work next week. Let me check.",
];
const confirmation = [
  "I’m only skipping this week. Ask me about ten next week.",
  "Please check with me first. I can’t promise every week.",
  "Exactly. Text me on Friday and I’ll confirm.",
];
export type Message = { mine: boolean; text: string };
export function thread(answers: number[], repaired: boolean) {
  const messages: Message[] = [{ mine: false, text: first }];
  const responses = [replies, continuation, timing, confirmation];
  answers.slice(0, 4).forEach((answer, index) => {
    const text = choices[index][answer];
    if (index !== 1 || answer !== 0) messages.push({ mine: true, text });
    messages.push({ mine: false, text: responses[index][answer] });
    if (index === 0 && answer !== 1 && repaired)
      messages.push(
        { mine: true, text: repair },
        { mine: false, text: replies[1] },
      );
  });
  return messages;
}
export { repair };
