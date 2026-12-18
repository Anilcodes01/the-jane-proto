import { reports } from "./scenes";
export function screen(
  ctx: CanvasRenderingContext2D,
  stage: number,
  current: number,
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
    text("Parcel updates", 220, 64);
    ["Shop email", "Courier text"].forEach((label, i) => {
      const y = 330 + i * 320;
      rect(48, y, 624, 278, 32, "#e6e1d6");
      text(label, y + 78, 38, 82);
      text("Delivered · 11:05", y + 162, 53, 82);
      text("Tracking  5821", y + 226, 35, 82);
    });
    text(stage === 7 ? "One courier scan" : "Reception · 5821 found", 1110, 46);
  } else if (stage === 3 || stage === 6) {
    text("Sunday market", 216, 64);
    [
      "Leena’s message",
      "Weekend Picks",
      "City Guide",
      "Friday’s flyer",
    ].forEach((name, i) => {
      const y = 340 + i * 226;
      rect(62, y, 596, 138, 24, i === 3 ? "#cddfcc" : "#e6e1d6");
      text(name, y + 84, 48, 108);
      if (i < 3) text("↓", y + 203, 58, 340);
    });
  } else if (stage === 4) {
    ctx.textAlign = "center";
    text("Phone call", 248, 45, 360);
    rect(212, 370, 296, 296, 148, "#386455");
    text("N", 578, 150, 360, "#fff7df");
    text("Nila", 790, 78, 360);
    text("Fruit stall", 870, 46, 360);
    text("00:18", 986, 40, 360);
    rect(284, 1120, 152, 152, 76, "#ac4835");
    text("End", 1213, 42, 360, "#fff");
  } else {
    const moved = stage === 5;
    text(
      moved
        ? "Message to Dad"
        : stage === 2
          ? reports[current].name
          : "Sunday market",
      220,
      59,
    );
    rect(58, 330, 604, 720, 24, "#244d42");
    for (let i = 0; i < 6; i++) {
      const x = 165 + (i % 3) * 188,
        y = 480 + Math.floor(i / 3) * 193;
      ctx.fillStyle = i % 2 ? "#efb342" : "#df6741";
      ctx.beginPath();
      ctx.arc(x, y, 78, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#b6cf8b";
      ctx.beginPath();
      ctx.ellipse(x + 25, y - 69, 39, 16, -0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    text("FRESH FRUIT", 865, 54, 120, "#fff4d7");
    text(moved ? "Mill Square" : "Rose Park", 965, 72, 120, "#fff4d7");
    text(
      moved
        ? "Nila · On site now"
        : stage === 2
          ? reports[current].trail
          : "Sunday  ·  8 am – noon",
      1165,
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
  ctx.fillText("Two sources", 180, 120);
  const rows = [
    ["FRIDAY", "Flyer · Rose Park"],
    ["COPIES", "Three listings"],
    ["SUNDAY", "Nila · Mill Square"],
    ["WHAT CHANGED", "Rain moved the stalls"],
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
