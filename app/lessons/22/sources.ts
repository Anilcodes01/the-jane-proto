export function screen(ctx: CanvasRenderingContext2D, stage: number) {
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
  text("8:12", 69, 34);
  rect(585, 44, 70, 25, 7, "#203e37");
  const ink = "#22453f",
    rust = "#934329";
  if (stage >= 7) {
    text("Sent", 218, 69);
    text("Sunday picnic", 385, 58);
    text("Yesterday  ·  6:14 pm", 465, 36);
    rect(60, 525, 600, 3, 0, "#cac4b9");
    text(stage === 7 ? "To   Sam  ⌄" : "To   sam@example.org", 630, 45);
    text("Meet by the lake", 795, 49);
    text("at eleven?", 865, 49);
    if (stage === 8) {
      rect(45, 995, 630, 220, 30, "#dbe6d8");
      text("CURRENT ADDRESS", 1080, 32, 80);
      text("sam@example.org", 1160, 48, 80);
    }
  } else {
    const slip = stage === 4;
    const found = stage >= 5;
    text("Maple Library", 215, 67);
    rect(60, 278, 600, 3, 0, "#c9bda7");
    text(
      slip ? "RETURN SLIP" : found ? "COPY LABEL" : "OVERDUE NOTICE",
      378,
      36,
      60,
      slip || found ? ink : rust,
    );
    rect(205, 440, 310, 410, 10, "#294661");
    rect(220, 440, 6, 410, 2, "#58748a");
    rect(252, 496, 215, 3, 1, "#ddbd80");
    text("THE", 581, 32, 262, "#f8edca");
    text(slip ? "QUIET" : "LAST", 643, 46, 262, "#f8edca");
    text(slip ? "HARBOUR" : "FERRY", 702, 39, 262, "#f8edca");
    rect(252, 768, 215, 3, 1, "#ddbd80");
    ctx.textAlign = "center";
    text(slip ? "The Quiet Harbour" : "The Last Ferry", 958, 54, 360);
    text(slip ? "Copy 481" : "Copy 418", 1055, 61, 360, rust);
    if (found) {
      for (let i = 0; i < 64; i++)
        rect(138 + i * 7, 1112, 2 + ((i * 13) % 5), 95, 0, ink);
    } else {
      text(
        slip ? "Saturday  ·  1 item returned" : "Please return this item",
        1170,
        40,
        360,
      );
      if (stage === 3) text("View Saturday’s slip", 1290, 38, 360);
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
  ctx.fillText("A fair check", 180, 120);
  const rows = [
    ["MY CLAIM", "I returned 418"],
    ["WHAT IF", "I scanned the other?"],
    ["THE SLIP", "Copy 481"],
    ["I FOUND", "418 in my bag"],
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
