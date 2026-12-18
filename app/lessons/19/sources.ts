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
  text("7:15", 69, 34);
  rect(585, 44, 70, 25, 7, "#203e37");
  if (stage === 6) {
    text("Walk to class", 235, 70);
    text("TODAY  ·  8 AM", 325, 36);
    text("Usual route", 505);
    text("24 min", 595, 70);
    text("Shortcut", 775);
    text("17 min", 865, 70);
    rect(50, 970, 620, 160, 28, "#f1dbc0");
    text("Roadworks today", 1065, 48, 92, "#824326");
  } else {
    text("Your order", 217, 72);
    text("Home  ·  Standard delivery", 290, 37);
    // A small menu illustration beside the basket line.
    function circle(x: number, y: number, r: number, color: string) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    circle(134, 447, 84, "#cd853c");
    circle(134, 447, 71, "#bc482c");
    for (const [x, y] of [
      [106, 418],
      [160, 415],
      [175, 460],
      [132, 488],
      [96, 464],
    ]) {
      circle(x, y, 19, "#ffe5aa");
      circle(x + 9, y - 9, 7, "#536b35");
    }
    text("2 × Margherita", 433, 48, 254);
    text("₹500", 496, 43, 254);
    rect(60, 590, 600, 3, 0, "#cfc6b5");
    const checked = stage >= 3;
    text(checked ? "CHECKOUT PREVIEW" : "CHOOSE ONE OFFER", 690, 36);
    const offers = [
      ["20% off", "₹500 − ₹100 + ₹110 delivery", "₹510"],
      ["Free delivery", "₹500 + ₹0 delivery", "₹500"],
    ];
    offers.forEach(([name, detail, total], i) => {
      const y = 740 + i * 222;
      rect(44, y, 632, 194, 24, i === 1 && stage >= 4 ? "#d7e3ce" : "#eae4d8");
      text(name, y + 78, 46, 76);
      if (checked) text(total, y + 78, 48, 522);
      text(
        checked ? detail : i ? "Delivery fee waived" : "On pizza subtotal",
        y + 148,
        37,
        76,
      );
    });
    if (stage === 4) {
      text("Express  ·  +₹30", 1250, 45);
      text("Arrives 20 min earlier", 1312, 37);
    } else if (stage === 2) text("Compare final totals", 1270, 43);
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
    ["QUESTION", "Which costs less?"],
    ["AGREEMENT", "Lower total wins"],
    ["CHECK", "Same order, both offers"],
    ["RESULT", "₹10 less this time"],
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
