export const events = [
  ["Chose delivery", "Known"],
  ["Changed the branch", "Known"],
  ["Delivery stayed selected", "Inferred"],
  ["Saw the final setting", "Uncertain"],
  ["Received order #42", "Known"],
  ["Receipt says pickup", "Known"],
];

export function receipt(ctx: CanvasRenderingContext2D, stage: number) {
  ctx.save();
  ctx.fillStyle = "#fcf4e4";
  ctx.fillRect(0, 0, 720, 1460);
  function text(s: string, y: number, size: number, x = 55, color = "#253e36") {
    ctx.fillStyle = color;
    ctx.font = size + "px Arial";
    ctx.fillText(s, x, y, 610);
  }
  const rule = (y: number) => {
    ctx.fillStyle = "#d9cfba";
    ctx.fillRect(55, y, 610, 3);
  };
  ctx.fillStyle = "#161e1b";
  ctx.beginPath();
  ctx.roundRect(250, 27, 220, 55, 28);
  ctx.fill();
  text("8:10", 71, 70, 34);
  text("BASIL", 209, 83, 55, "#a63821");
  text("PIZZA   /   MARKET ROAD", 276, 36);
  rule(327);
  text("Order #42", 460, 78);
  text("Ready", 544, 54, 55, "#31724b");
  if (stage < 3) {
    ctx.fillStyle = "#e2a15d";
    ctx.beginPath();
    ctx.arc(360, 856, 224, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#c34729";
    ctx.beginPath();
    ctx.arc(360, 856, 194, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4,
        r = 42 + 11 * i;
      ctx.fillStyle = "#ffdea1";
      ctx.beginPath();
      ctx.arc(360 + r * Math.cos(a), 856 + r * Math.sin(a), 31, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#486838";
      ctx.beginPath();
      ctx.ellipse(
        389 + r * Math.cos(a),
        826 + r * Math.sin(a),
        13,
        26,
        a,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
    text("2 × Margherita", 1210, 58, 162);
  } else {
    rule(631);
    text("ORDER TYPE", 712, 36);
    ctx.fillStyle = "#f4dfba";
    ctx.fillRect(55, 758, 610, 140);
    text("Pickup", 853, 78, 90, "#923f25");
    text("Market Road counter", 1008, 51);
    rule(1085);
    text("2 × Margherita", 1196, 51);
  }
  ctx.fillStyle = "#24382f";
  ctx.fillRect(232, 1414, 256, 10);
  ctx.restore();
}
export function timeline(ctx: CanvasRenderingContext2D, step: number) {
  ctx.save();
  ctx.fillStyle = "#f6ebd5";
  ctx.fillRect(0, 0, 720, 1100);
  ctx.fillStyle = "#253d34";
  ctx.font = "54px Georgia";
  ctx.fillText("Order #42", 183, 110);
  events.forEach(([label, status], i) => {
    if (step < 4) return;
    const y = 211 + i * 143;
    ctx.fillStyle = status === "Known" ? "#336a56" : "#9a4828";
    ctx.font = "bold 29px Arial";
    ctx.fillText(
      step === 4 && i === 2 ? "YOUR CALL" : status.toUpperCase(),
      182,
      y,
    );
    ctx.fillStyle = "#273931";
    ctx.font = "39px Georgia";
    ctx.fillText(label, 182, y + 55, 488);
    ctx.fillStyle = "#cabfa9";
    ctx.fillRect(182, y + 81, 485, 2);
  });
  ctx.restore();
}
