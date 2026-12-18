import { attempts, makes, impressions } from "./scenes";
export function screen(
  ctx: CanvasRenderingContext2D,
  stage: number,
  first: number,
  highlights: boolean,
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
  if (stage >= 7) {
    text("Bread school", 210, 68);
    text("First loaves", 295, 44);
    for (let i = 0; i < 3; i++) {
      const y = 380 + i * 288;
      rect(55, y, 610, 254, 26, "#e9dfcf");
      for (const x of [205, 500]) {
        ctx.save();
        ctx.translate(x, y + 152);
        ctx.scale(1, x === 205 ? 0.45 : 1);
        ctx.fillStyle = x === 205 ? "#ca9557" : "#a55625";
        ctx.beginPath();
        ctx.ellipse(0, 0, 113, 76 + i * 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.rotate(0.38);
        for (const dx of [-47, 0, 47]) rect(dx - 7, -51, 14, 81, 7, "#f9ce87");
        ctx.restore();
      }
    }
    text("Before", 1320, 38, 137);
    text("After", 1320, 38, 455);
  } else if (stage >= 4) {
    text(highlights ? "Highlights" : "Full drill", 217, 68);
    text("Corner shots", 297, 42);
    attempts.forEach((hit, i) => {
      const x = 60 + (i % 5) * 122,
        y = 387 + Math.floor(i / 5) * 122;
      if (highlights && !hit) return;
      rect(x, y, 106, 106, 22, hit ? "#22584e" : "#e4dbcb");
      ctx.textAlign = "center";
      text(String(i + 1), y + 68, 42, x + 53, hit ? "#fffaf0" : "#685744");
      ctx.textAlign = "left";
    });
    text(makes + " made", 1100, 52);
    text(
      highlights ? "Only selected shots" : attempts.length - makes + " missed",
      1185,
      44,
    );
    if (stage === 6) text("First read · " + impressions[first], 1310, 37);
  } else {
    text("Corner shots", 208, 64);
    text("My new wrist trick", 285, 42);
    ctx.save();
    rect(46, 353, 628, 644, 28, "#2f524b");
    ctx.clip();
    rect(112, 425, 496, 298, 14, "#ece6d8");
    rect(236, 523, 248, 159, 5, "#a94f32");
    rect(247, 534, 226, 137, 2, "#ece6d8");
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#fff8df";
    for (let i = 0; i < 10; i++) {
      ctx.beginPath();
      ctx.moveTo(221 + i * 31, 696);
      ctx.lineTo(273 + i * 19, 899);
      ctx.stroke();
    }
    for (let i = 0; i < 5; i++)
      rect(225 + i * 11, 710 + i * 41, 270 - i * 22, 5, 2, "#fff8df");
    ctx.translate(360, 668);
    ctx.rotate(-0.35);
    ctx.fillStyle = "#db712f";
    ctx.beginPath();
    ctx.arc(0, 0, 107, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = "#64331f";
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-107, 0);
    ctx.lineTo(107, 0);
    ctx.moveTo(0, -107);
    ctx.lineTo(0, 107);
    ctx.stroke();
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 52, -92);
      ctx.quadraticCurveTo(side * 123, 0, side * 52, 92);
      ctx.stroke();
    }
    ctx.restore();
    rect(205, 683, 310, 23, 11, "#b5391a");
    for (let i = 0; i < 5; i++) rect(60 + 122 * i, 1060, 110, 12, 6, "#38675c");
    text("5 clips  ·  5 baskets", 1178, 53);
    if (stage === 3) text("Full practice available", 1284, 41);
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
  ctx.fillText("What’s missing?", 180, 120);
  const rows = [
    ["HIGHLIGHTS", "5 baskets shown"],
    ["FULL DRILL", "25 attempts"],
    ["LEFT OUT", "20 misses"],
    ["UNKNOWN", "Usual shooting rate"],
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
