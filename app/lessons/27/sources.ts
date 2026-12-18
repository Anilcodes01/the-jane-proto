import { trials } from "./scenes";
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
  text("8:10", 69, 34);
  rect(585, 44, 70, 25, 7, "#203e37");
  const trial = trials[first];
  if (stage >= 7) {
    text("Reading log", 220, 70);
    text("20 minutes per session", 310, 43);
    ["Alerts off", "Alerts on"].forEach((label, i) => {
      const y = 460 + i * 366;
      rect(48, y, 624, 310, 30, "#e6dfd2");
      text(label, y + 90, 50, 90);
      text(
        stage === 7 ? "Recall quiz" : i ? "6 facts" : "8 facts",
        y + 192,
        62,
        90,
      );
      text(
        stage === 7 ? "20 minutes" : i ? "Poor sleep" : "Usual sleep",
        y + 262,
        36,
        90,
      );
    });
  } else if (stage >= 5) {
    text("Tasting notes", 215, 65);
    text(trial.factor, 302, 42);
    trial.results.forEach((result, i) => {
      const y = 400 + i * 237;
      rect(54, y, 612, 193, 28, "#e8e0d3");
      text("Day " + (i + 1), y + 115, 47, 94);
      text(result === "Tie" ? result : "Cup " + result, y + 115, 55, 432);
    });
    text("B   ·   " + trial.cup, 1230, 44);
  } else {
    text("Morning tea", 210, 68);
    text(stage < 2 ? "Recipe diary" : trial.factor, 294, 42);
    const recipes = [
      "1 bag · 2 min",
      stage < 2 ? "2 bags · 4 min" : stage === 2 ? "Choose recipe" : trial.cup,
    ];
    recipes.forEach((recipe, i) => {
      const y = 400 + i * 402;
      const empty = i === 1 && stage === 2;
      rect(42, y, 636, 357, 36, "#e6dfd0");
      ctx.save();
      ctx.translate(191, y + 177);
      ctx.shadowColor = "#452e2444";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 10;
      rect(74, -26, 60, 52, 20, "#fffaf0");
      function circle(radius: number, color: string | CanvasGradient) {
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
      circle(105, "#fffaf0");
      ctx.shadowColor = "transparent";
      const tea = ctx.createRadialGradient(-22, -30, 8, 0, 0, 90);
      tea.addColorStop(0, i ? "#903e11" : "#ca7827");
      tea.addColorStop(1, i ? "#50220d" : "#863408");
      circle(90, empty ? "#d7cdbd" : tea);
      ctx.beginPath();
      ctx.arc(0, 0, 78, 3.45, 4.43);
      ctx.strokeStyle = "#ffffff77";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.restore();
      text(
        stage < 2 ? (i ? "Yesterday" : "Usual") : i ? "Cup B" : "Cup A",
        y + 137,
        48,
        356,
      );
      text(recipe, y + 215, 38, 356);
    });
    text(
      stage === 4 ? "Day 1  ·  Cup B preferred" : "200 ml per cup",
      1290,
      42,
    );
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
  ctx.fillText("A fair test", 180, 120);
  const rows = [
    ["BASELINE", "One bag, two minutes"],
    ["CHANGE", "One factor only"],
    ["MEASURE", "Which tastes better?"],
    ["LIMIT", "Three mornings"],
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
