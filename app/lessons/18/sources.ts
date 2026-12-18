export const questions = [
  "Are you sure?",
  "Where did you hear that?",
  "Who else heard this?",
];
export const replies = [
  "Pretty sure. Dev told me.",
  "Dev told me in the lift.",
  "Three of us heard it from Dev.",
];
export const dev =
  "I saw a plumber at the gate. I figured they’d shut off the water everywhere.";
export function screen(
  ctx: CanvasRenderingContext2D,
  stage: number,
  choice: number,
) {
  ctx.save();
  ctx.fillStyle = "#f5f1e8";
  ctx.fillRect(0, 0, 720, 1460);
  function rect(
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    color: string,
  ) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  }
  function text(
    value: string,
    y: number,
    size = 43,
    x = 60,
    color = "#203e37",
  ) {
    ctx.fillStyle = color;
    ctx.font = size + "px Arial";
    ctx.fillText(value, x, y, 600);
  }
  rect(255, 25, 210, 55, 29, "#17191b");
  text("7:15", 69, 34);
  rect(585, 44, 70, 25, 7, "#203e37");
  if (stage === 4) {
    text("Oak Court", 240, 78);
    text("MAINTENANCE OFFICE", 322, 40);
    rect(60, 390, 600, 3, 0, "#bcc1b1");
    text("Water supply", 528, 65);
    text("Tomorrow", 640, 44);
    rect(44, 718, 632, 241, 28, "#d7e3ce");
    text("Block B only", 820, 68, 80);
    text("10 am – noon", 905, 50, 80);
    text("No work scheduled", 1090);
    text("in Blocks A or C.", 1150);
  } else {
    text("Oak Court", 200, 60);
    text("Residents’ chat", 258, 37);
    function bubble(name: string, value: string, y: number, mine = false) {
      const lines: string[] = [];
      let line = "";
      ctx.font = "42px Arial";
      for (const word of value.split(" ")) {
        const next = line ? line + " " + word : word;
        if (ctx.measureText(next).width > 505) {
          lines.push(line);
          line = word;
        } else line = next;
      }
      lines.push(line);
      const x = mine ? 103 : 37,
        h = 98 + lines.length * 49;
      rect(x, y, 580, h, 29, mine ? "#25574d" : "#e5dfd3");
      text(name, y + 49, 32, x + 33, mine ? "#ffdfa9" : "#94442e");
      lines.forEach((s, i) =>
        text(s, y + 98 + i * 49, 42, x + 33, mine ? "#fff" : "#202c2a"),
      );
      return y + h + 16;
    }
    let y = bubble("Meera", "No water in any block tomorrow!", 315);
    if (stage >= 1) y = bubble("You", questions[choice], y, true);
    if (stage >= 1) y = bubble("Meera", replies[choice], y);
    if (stage >= 2) bubble("Dev", dev, y);
  }
  rect(230, 1416, 260, 11, 5, "#202522");
  ctx.restore();
}
export function notes(ctx: CanvasRenderingContext2D, complete: boolean) {
  ctx.save();
  ctx.fillStyle = "#f8eed9";
  ctx.fillRect(0, 0, 720, 1100);
  ctx.fillStyle = "#243e35";
  ctx.font = "48px Georgia";
  ctx.fillText("Where it began", 180, 120);
  const rows = [
    ["OBSERVED", "Dev saw a plumber"],
    ["INFERRED", "All blocks affected"],
    ["REPEATED", "Meera told the chat"],
    ["VERIFIED", "Block B · 10 to noon"],
  ];
  if (complete)
    rows.forEach(([label, value], i) => {
      const y = 235 + i * 210;
      ctx.fillStyle = "#965137";
      ctx.font = "bold 29px Arial";
      ctx.fillText(label, 187, y);
      ctx.fillStyle = "#213e37";
      ctx.font = "italic 43px Georgia";
      ctx.fillText(value, 187, y + 70, 485);
      ctx.fillStyle = "#bfaf91";
      ctx.fillRect(187, y + 99, 482, 2);
    });
  ctx.restore();
}
