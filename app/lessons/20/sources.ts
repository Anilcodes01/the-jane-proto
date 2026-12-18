import { opening, update, cake, scenes } from "./scenes";
export function screen(
  ctx: CanvasRenderingContext2D,
  stage: number,
  draft: string,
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
  text("2:15", 69, 34);
  rect(585, 44, 70, 25, 7, "#203e37");
  text(stage === 6 ? "Anya" : "Arun · Cycle Works", 195, 58);
  text("Today", 250, 36);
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
  if (stage === 6) bubble("Anya", cake, 310);
  else if (stage >= 5) {
    const y = bubble("Arun", update, 310);
    bubble("You", scenes[4].choices[2], y, true);
  } else if (stage === 4) {
    const y = bubble("You", draft, 290, true);
    bubble("Arun", update, y);
  } else {
    const y = bubble("Arun", opening, 310);
    if (draft) bubble("Draft", draft, y, true);
    else {
      rect(65, 1190, 590, 110, 52, "#e6dfd3");
      text("Message", 1260, 40, 105, "#73695e");
    }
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
  ctx.fillText("Before you go", 180, 120);
  const rows = [
    ["SETTLED", "Puncture fixed"],
    ["OPEN", "Pickup today?"],
    ["NEXT STEP", "Arun calls by five"],
    ["CHECK", "Did I get that right?"],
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
