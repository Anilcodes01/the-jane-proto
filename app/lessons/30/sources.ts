import { shows } from "./scenes";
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
  text(
    stage >= 7 ? "9:40" : stage >= 5 ? "8:32" : stage >= 2 ? "8:31" : "8:30",
    69,
    34,
  );
  rect(585, 44, 70, 25, 7, "#203e37");
  function poster(i: number, y: number) {
    ctx.save();
    ctx.translate(60, y);
    rect(0, 0, 600, 312, 26, i ? "#284e47" : "#943c29");
    ctx.clip();
    ctx.fillStyle = "#f3c475";
    ctx.beginPath();
    ctx.arc(452, 110, 72, 0, Math.PI * 2);
    ctx.fill();
    if (i) {
      for (let n = 0; n < 6; n++) {
        const top = 145 + (n % 3) * 39;
        rect(n * 105, top, 110, 180, 0, n % 2 ? "#729684" : "#507965");
        for (let j = 0; j < 3; j++)
          rect(n * 105 + 17 + j * 28, top + 20, 14, 26, 1, "#ffe1a4");
      }
    } else {
      rect(0, 235, 600, 77, 0, "#592f29");
      rect(386, 152, 147, 83, 31, "#fff0ca");
      ctx.lineWidth = 12;
      ctx.strokeStyle = "#fff0ca";
      ctx.beginPath();
      ctx.arc(529, 191, 29, 0, Math.PI * 2);
      ctx.stroke();
      rect(356, 227, 209, 11, 6, "#f3c475");
    }
    ctx.font = "italic 54px Georgia";
    ctx.fillStyle = "#fff5df";
    ctx.fillText(shows[i].title, 32, 94, 325);
    ctx.restore();
  }
  if (stage >= 7) {
    text("Park entrances", 222, 68);
    rect(57, 342, 606, 645, 30, "#d3e1c7");
    ctx.lineWidth = 23;
    ctx.strokeStyle = "#fff9e8";
    ctx.beginPath();
    ctx.ellipse(355, 661, 210, 211, 0, 0, Math.PI * 2);
    ctx.stroke();
    rect(103, 620, 84, 84, 42, "#235c49");
    rect(523, 620, 84, 84, 42, stage === 8 ? "#a84531" : "#235c49");
    text("W", 677, 42, 125, "white");
    text("E", 677, 42, 551, "white");
    text(stage === 7 ? "East gate · 10 am" : "West gate · 10 am", 1110, 53);
    if (stage === 8) text("East gate closed until noon", 1201, 39);
  } else if (stage < 3) {
    text("Watchlist", 222, 68);
    text("Family call  ·  9 pm", 302, 41);
    shows.forEach((show, i) => {
      const y = 382 + i * 470;
      poster(i, y);
      text(
        stage === 2
          ? show.minutes + " min   ·   Captions listed"
          : "Comedy   ·   Saved",
        y + 383,
        40,
      );
    });
  } else {
    const i = stage >= 5 ? 1 - first : first;
    text(stage >= 5 ? "Now playing" : "Up next", 215, 64);
    poster(i, 340);
    text(shows[i].minutes + " min   ·   Comedy", 745, 42);
    if (stage === 3) {
      rect(60, 880, 600, 220, 22, "#e9ddcb");
      text("Trending tonight", 968, 46, 95);
      text("98% liked this", 1045, 41, 95);
    } else if (stage === 4) {
      text("Captions", 955, 61);
      text("Unavailable for this episode", 1045, 42, 60, "#953821");
    } else {
      rect(60, 846, 600, 222, 20, "#243733");
      text(i ? "“You planted mint" : "“Table for two?", 938, 44, 94, "white");
      text(
        i ? "in my boots?”" : "There’s only one chair.”",
        1003,
        44,
        94,
        "white",
      );
      text("Captions on", 1175, 42);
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
  ctx.fillText("When to stop", 180, 120);
  const rows = [
    ["LIMIT", "Two minutes"],
    ["CHECK", "Under 25 min + captions"],
    ["IGNORE", "Another recommendation"],
    ["REOPEN", "Captions unavailable"],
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
