import { labels } from "./scenes";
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
    ["5:20", "5:25", "5:25", "5:25", "5:35", "6:09", "6:09", "11:05", "11:30"][
      stage
    ],
    69,
    34,
  );
  rect(585, 44, 70, 25, 7, "#203e37");
  if (stage >= 7) {
    text("Print Studio", 218, 66);
    text("Order  0148", 302, 42);
    rect(60, 390, 600, 420, 28, "#ad5031");
    for (let i = 0; i < 5; i++)
      rect(
        205 - i * 10,
        462 + i * 10,
        340,
        238,
        6,
        i === 4 ? "#f6e8cb" : "#d8b190",
      );
    text("POSTERS", 646, 53, 210);
    text(stage === 7 ? "Trimming pending" : "Ready for pickup", 957, 54);
    text(stage === 7 ? "Printing complete" : "At the counter", 1050, 42);
  } else if (stage === 6) {
    text("Your forecast", 230, 66);
    const timeline = [
      ["5:25   ·   By six?", labels[first]],
      ["5:35   ·   By six?", "Unlikely"],
      ["6:09   ·   At station?", "Verified"],
    ];
    timeline.forEach(([time, status], i) => {
      const y = 365 + i * 328;
      text(time, y, 39);
      text(status, y + 110, 72);
      rect(60, y + 175, 600, 2, 0, "#c4bda9");
    });
  } else {
    const delayed = stage === 4,
      arrived = stage === 5;
    const ink = delayed ? "#92472c" : "#245649";
    text("Valley Express", 217, 64);
    text("Today  ·  Inbound", 298, 39);
    rect(50, 382, 620, 338, 36, delayed ? "#f1dfcd" : "#dce7db");
    text(
      stage === 0 ? "Scheduled" : arrived ? "Arrived" : "Estimated arrival",
      489,
      43,
      89,
      ink,
    );
    text(
      stage === 0
        ? "5:45 pm"
        : arrived
          ? "6:09 pm"
          : delayed
            ? "6:12 pm"
            : "5:48 pm",
      643,
      98,
      86,
      ink,
    );
    rect(92, 842, 8, 304, 4, "#c9c5b8");
    rect(
      92,
      842,
      8,
      arrived ? 304 : delayed ? 225 : stage === 0 ? 0 : 88,
      4,
      ink,
    );
    rect(75, 821, 42, 42, 21, ink);
    rect(75, 1125, 42, 42, 21, arrived ? ink : "#c9c5b8");
    text("Hill Road", 860, 48, 162);
    text(stage === 0 ? "Previous stop" : "Departed 5:25", 924, 35, 162);
    if (delayed) text("Signal hold", 1044, 41, 162, ink);
    text("Central", 1164, 48, 162);
    text(arrived ? "Platform 2" : "Scheduled 5:45", 1230, 35, 162);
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
  ctx.fillText("How sure?", 180, 120);
  const rows = [
    ["CLAIM", "Arrival by six"],
    ["5:25  ·  LIKELY", "Expected at 5:48"],
    ["5:35  ·  UNLIKELY", "Delayed until ~6:12"],
    ["6:09  ·  VERIFIED", "On platform two"],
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
