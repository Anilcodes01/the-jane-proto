import { rounds } from "./scenes";
export function screen(
  ctx: CanvasRenderingContext2D,
  stage: number,
  musicFirst: boolean,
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
  text("8:12", 69, 34);
  rect(585, 44, 70, 25, 7, "#203e37");
  if (stage >= 7) {
    text("Reading log", 220, 68);
    text("Pages read", 315, 40);
    ["Last week", "This week"].forEach((label, i) => {
      const y = 500 + i * 300;
      text(label, y, 48);
      rect(60, y + 56, 600, 72, 20, "#e4ded1");
      rect(60, y + 56, i ? 600 : 300, 72, 20, "#326451");
      text(i ? "84 pages" : "42 pages", y + 215, 41);
    });
    text("Window seat · New book", 1210, 41);
  } else if (stage >= 5) {
    text("Folding times", 220, 66);
    text("10 shirts per pile", 295, 40);
    const order = musicFirst ? [0, 1] : [1, 0];
    order.slice(0, stage === 5 ? 1 : 2).forEach((index, i) => {
      const y = 390 + i * 400;
      rect(46, y, 628, 350, 28, "#e5e0d4");
      text("DAY " + (i + 1), y + 75, 35, 88, "#92472c");
      const modes: ("music" | "quiet")[] =
        index === 0 ? ["music", "quiet"] : ["quiet", "music"];
      modes.forEach((mode, j) => {
        text(
          mode === "music" ? "Playlist" : "Silence",
          y + 177 + 100 * j,
          48,
          88,
        );
        text(rounds[index][mode], y + 177 + 100 * j, 56, 491);
      });
    });
    text(
      stage === 5 ? "Next · Reverse order" : "Average · 4:15 each",
      1275,
      47,
    );
  } else if (stage >= 3) {
    text("Stopwatch", 225, 66);
    ctx.beginPath();
    ctx.arc(360, 665, 278, 0, 2 * Math.PI);
    ctx.strokeStyle = "#c0cabc";
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.textAlign = "center";
    text("00:00", 707, 125, 360);
    text("10 shirts per pile", 1080, 49, 360);
    text("Playlist   /   Silence", 1174, 40, 360);
  } else {
    text("Sunday mix", 218, 66);
    rect(60, 302, 600, 520, 28, "#ad5031");
    for (let i = 0; i < 38; i++) {
      const h = 45 + Math.abs(Math.sin(i * 0.29) * Math.cos(i * 0.12)) * 235;
      rect(104 + i * 13.5, 520 - h / 2, 7, h, 4, "#ffe7b9");
    }
    text("Side A", 751, 58, 110, "#fff1cc");
    text("Folding timer", 941, 42);
    text("08:00", 1085, 118);
    text("Last Sunday   14:00", 1190, 44);
    if (stage > 0) text("Half load · Socks paired", 1280, 40);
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
  ctx.fillText("Laundry day", 180, 120);
  const rows = [
    ["FIRST GUESS", "Music saves time"],
    ["ALSO CHANGED", "Less laundry, help"],
    ["FAIR CHECK", "Ten shirts each"],
    ["AVERAGE TIME", "4:15 either way"],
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
