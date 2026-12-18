import { openings, request, reason, plan } from "./scenes";
export function screen(
  ctx: CanvasRenderingContext2D,
  stage: number,
  first: number,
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
  text(stage >= 5 && stage <= 6 ? "4:48" : "2:15", 69, 34);
  rect(585, 44, 70, 25, 7, "#203e37");
  text(stage >= 7 ? "Dev" : "Asha", 195, 58);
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
  if (stage >= 7) {
    const y = bubble(
      "Dev",
      "Can we share a cab at seven instead of eight?",
      318,
    );
    if (stage === 8) bubble("Dev", "I need to collect a key by eight.", y);
  } else if (stage >= 5) {
    const y = bubble("Asha", plan, 306);
    rect(38, y, 644, 545, 31, "#c3b69e");
    ctx.save();
    ctx.clip();
    ctx.translate(38, y);
    ctx.fillStyle = "#927257";
    ctx.fillRect(0, 346, 644, 200);
    for (let i = 0; i < 3; i++) {
      const x = [38, 332, 185][i],
        top = i === 2 ? 40 : 247;
      ctx.shadowColor = "#39261055";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 8;
      rect(x, top, 282, 207, 4, "#b68351");
      ctx.shadowColor = "transparent";
      rect(x + 120, top, 42, 207, 0, "#d6ae77");
      rect(x, top + 34, 282, 3, 0, "#754f32");
      rect(x + 49, top + 77, 184, 81, 3, "#f8efdb");
      text("BOOKS  " + (i + 1), top + 129, 30, x + 66);
    }
    ctx.restore();
    text("4:48 pm", y + 601, 33);
  } else if (stage === 4) {
    bubble("Asha", reason, 312);
  } else {
    let y = bubble("Asha", request, 308);
    if (stage >= 2) {
      y = bubble("You", openings[first].ask, y, true);
      bubble("Asha", openings[first].reply, y);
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
  ctx.fillText("The handoff", 180, 120);
  const rows = [
    ["MY LIMIT", "Leave by 5:10"],
    ["ASHA’S LIMIT", "Leave by five"],
    ["AGREEMENT", "Boxes first, then table"],
    ["OBSERVED", "Three boxes packed"],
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
