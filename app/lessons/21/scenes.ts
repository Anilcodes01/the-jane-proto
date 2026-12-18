const hunches = [
  "The media volume is at zero.",
  "This episode has a silent opening.",
  "The sound is going to another device.",
];

export function getScenes(hunch: number) {
  return [
    {
      title: "Playing, but silent.",
      body: "You’re having breakfast at home. You tap play on a podcast. The timer moves from 0:12 to 0:18, but you hear nothing.",
      prompt: "How would you describe the problem?",
      choices: [
        "The phone speaker is broken.",
        "The timer moves and I hear nothing.",
        "The host forgot to turn on the mic.",
      ],
      hints: [
        "A broken speaker could explain it. What did you actually observe?",
        "",
        "You haven’t heard the recording anywhere else yet.",
      ],
    },
    {
      title: "Your first instinct.",
      body: "You listened on this phone yesterday. Today, the kitchen is quiet.",
      prompt: "What’s your first guess?",
      choices: hunches,
    },
    {
      title: "Give the others a chance.",
      body:
        "Your first guess was “" +
        hunches[hunch] +
        "” Keep it in play. Before touching the controls, consider what each explanation predicts.",
      prompt: "Which list gives you three different things to check?",
      choices: [
        "Muted, turned down, set to zero.",
        "Bad recording, missing audio, silent track.",
        "Volume level, episode audio, playback device.",
      ],
      hints: [
        "Those all point to the same volume control.",
        "All three focus on the recording. What else could be happening?",
        "",
      ],
    },
    {
      title: "What would you expect?",
      body: "Zero volume would show on the slider. A silent opening could end if you skip ahead.",
      prompt: "If sound is going elsewhere, what should the player show?",
      choices: [
        "Another device selected for playback.",
        "The timer stuck at zero.",
        "A shorter episode.",
      ],
      hints: [
        "",
        "The timer can advance while another device plays the audio.",
        "Changing speakers leaves the recording’s length unchanged.",
      ],
    },
    {
      title: "Choose a quick check.",
      body: "You can inspect the controls without changing anything. Which check would tell you about two possibilities at once?",
      choices: [
        "Replay the opening.",
        "Open the volume and output controls.",
        "Read the episode description.",
      ],
      hints: [
        "Hearing silence again would fit all three guesses.",
        "",
        "The description won’t show where the sound is going.",
      ],
    },
    {
      title: "The bedroom speaker.",
      body: "Media volume is at 45%. The selected output is the Bluetooth speaker in your bedroom.",
      prompt: "How can you tell whether that explains the silence?",
      choices: [
        "Turn the volume all the way up.",
        "Start a different episode on the phone speaker.",
        "Replay the same few seconds through the phone at 45%.",
      ],
      hints: [
        "That could make the bedroom speaker very loud. Try changing only the output.",
        "Changing the episode too would leave you wondering which change helped.",
        "",
      ],
    },
    {
      title: "“Good morning. Today we’re…”",
      body:
        "The same opening plays clearly through your phone. " +
        (hunch === 2
          ? "Your first guess held up. The replay gave you a reason to trust it."
          : "Your first guess was “" +
            hunches[hunch] +
            "” The replay gave you a reason to change your mind."),
      prompt:
        "Keep three explanations alive. Describe the problem, think of different causes and ask what each would predict. Pick a check that separates them. Once you can act, you can stop investigating.",
      choices: ["Try it with a missing photo"],
    },
    {
      title: "Where’s the group photo?",
      body: "You can’t find yesterday’s photo in your shared album. Maybe it’s still uploading, you opened a different album, or the camera never saved it.",
      prompt: "What would narrow that down?",
      choices: [
        "Look for the original on your phone and check its sharing status and destination.",
        "Refresh the empty album three times.",
        "Assume it was deleted and ask everyone to pose again.",
      ],
      hints: [
        "",
        "An empty album still fits all three explanations. Check somewhere else.",
        "You might already have the picture. Look for a check that saves everyone a second shoot.",
      ],
    },
    {
      title: "Five minutes, three guesses.",
      body: "The original is on your phone. Its destination is the right album, and it says “Waiting for Wi-Fi”. You can connect and let the upload finish.",
      prompt:
        "Today, pick one small puzzle. Write down three different causes before looking for clues. Beside each, write what you’d expect to see. Try the check that rules out the most possibilities. Which clue changed your mind? Stop when another check wouldn’t change what you do next.",
      choices: [],
    },
  ];
}
