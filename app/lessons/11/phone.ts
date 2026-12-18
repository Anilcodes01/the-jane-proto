import type { Message } from "./conversation";

export function paintChat(ctx: CanvasRenderingContext2D, messages: Message[]) {
  ctx.save();
  ctx.fillStyle = "#f5f1e7";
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
    x: number,
    y: number,
    size: number,
    color = "#213b30",
  ) {
    ctx.font = size + "px Arial";
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
  }
  rect(252, 24, 216, 57, 29, "#131518");
  text("7:35", 60, 69, 34);
  rect(580, 44, 70, 26, 8, "#213b30");
  rect(60, 126, 99, 99, 50, "#ad6645");
  text("A", 93, 191, 44, "white");
  text("Arun", 191, 192, 54);
  rect(0, 267, 720, 2, 0, "#d6cfc2");
  let bottom = 1255;
  for (const { mine, text: value } of [...messages].reverse()) {
    ctx.font = "42px Arial";
    const lines: string[] = [];
    let line = "";
    for (const word of value.split(" ")) {
      const next = line ? line + " " + word : word;
      if (ctx.measureText(next).width > 505) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    lines.push(line);
    const height = lines.length * 54 + 50;
    const y = bottom - height;
    if (y < 300) break;
    const x = mine ? 112 : 30;
    rect(x, y, 578, height, 40, mine ? "#275949" : "#e3ddd0");
    lines.forEach((s, i) =>
      text(s, x + 34, y + 65 + 54 * i, 42, mine ? "#fffaf0" : "#222923"),
    );
    bottom = y - 26;
  }
  rect(47, 1294, 626, 90, 45, "#e7e2d8");
  text("Message", 90, 1353, 39, "#72786e");
  rect(240, 1421, 240, 11, 5, "#131518");
  ctx.restore();
}

export function court(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.fillStyle = "#225147";
  ctx.fillRect(0, 0, 720, 1100);
  ctx.fillStyle = "#f5e6bf";
  ctx.font = "48px Georgia";
  ctx.fillText("Sunday doubles", 205, 128);
  ctx.strokeStyle = "#e0d5b7";
  ctx.lineWidth = 5;
  ctx.strokeRect(219, 200, 420, 770);
  for (const x of [255, 603]) ctx.strokeRect(x, 200, 1, 770);
  for (const y of [254, 468, 585, 702, 916]) ctx.strokeRect(219, y, 420, 1);
  ctx.fillRect(427, 200, 5, 268);
  ctx.fillRect(427, 702, 5, 268);
  ctx.restore();
}
