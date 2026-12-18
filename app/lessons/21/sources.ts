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
  if (stage >= 7) {
    text("Shared album", 205, 62);
    text("Sunday picnic", 291, 43);
    rect(58, 386, 604, 570, 32, "#e4dece");
    if (stage === 7) {
      text("No photos yet", 690, 50, 198);
    } else {
      ctx.save();
      rect(58, 386, 604, 570, 32, "#b8d2ce");
      ctx.clip();
      ctx.fillStyle = "#ffe9ad";
      ctx.beginPath();
      ctx.arc(502, 525, 73, 0, Math.PI * 2);
      ctx.fill();
      for (const [x, y, r, color] of [
        [137, 1010, 390, "#849975"],
        [550, 1040, 350, "#446857"],
      ] as const) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, r, Math.PI, 2 * Math.PI);
        ctx.fill();
      }
      ctx.restore();
      text("Waiting for Wi-Fi", 1170, 52);
    }
  } else {
    text("NOW PLAYING", 202, 34, 235);
    rect(96, 268, 528, 512, 26, "#23473f");
    ctx.fillStyle = "#edb778";
    ctx.beginPath();
    ctx.arc(360, 510, 155, 0, Math.PI * 2);
    ctx.fill();
    rect(96, 547, 528, 194, 0, "#23473f");
    for (let i = 0; i < 37; i++) {
      const h = 40 + Math.abs(Math.sin(i * 0.27)) * 80;
      rect(151 + i * 11, 548 - h / 2, 5, h, 2, "#fff2cf");
    }
    text("First Light", 705, 70, 205, "#fff2cf");
    text("The morning walk", 875, 55);
    text("First Light   ·   Episode 12", 940, 36);
    rect(60, 1000, 600, 9, 4, "#d3cebf");
    rect(60, 1000, 18, 9, 4, "#24574a");
    text("0:18", 1060, 32);
    text("12:40", 1060, 32, 569);
    if (stage < 5) {
      rect(290, 1110, 140, 140, 70, "#23473f");
      for (const x of [330, 373]) rect(x, 1150, 17, 60, 4, "#fff2cf");
    } else {
      rect(42, 1100, 636, 246, 35, "#dce6d9");
      text(stage === 5 ? "Bedroom speaker" : "This phone", 1190, 51, 83);
      rect(84, 1260, 405, 14, 7, "#b3c6b5");
      rect(84, 1260, 182, 14, 7, "#23473f");
      text("45%", 1280, 39, 525);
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
  ctx.fillText("Three guesses", 180, 120);
  const rows = [
    ["VOLUME", "Slider at zero?"],
    ["RECORDING", "Silent opening?"],
    ["OUTPUT", "Another speaker?"],
    ["CHECK", "Same clip on phone"],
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
