export const walks = [
  { day: "Monday", minutes: 12 },
  { day: "Tuesday", minutes: 13 },
  { day: "Wednesday", minutes: 12 },
  { day: "Thursday", minutes: 24 },
];

export function drawWalk(
  ctx: CanvasRenderingContext2D,
  count: number,
  route: "usual" | "detour" | null,
) {
  ctx.save();
  ctx.fillStyle = "#faf7ef";
  ctx.fillRect(0, 0, 720, 1460);
  function label(
    text: string,
    x: number,
    y: number,
    size = 42,
    color = "#203c32",
  ) {
    ctx.fillStyle = color;
    ctx.font = "500 " + size + "px Arial";
    ctx.fillText(text, x, y);
  }
  label("8:42", 60, 72, 34);
  ctx.fillStyle = "#171918";
  ctx.beginPath();
  ctx.roundRect(254, 25, 212, 55, 28);
  ctx.fill();
  label("Home to café", 48, 210, 69);
  const detour = route === "detour";
  const green = "#265e50",
    red = "#a54326";
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(40, 270, 640, 530, 30);
  ctx.clip();
  ctx.fillStyle = "#e8e3d5";
  ctx.fillRect(40, 270, 640, 530);
  ctx.fillStyle = "#b9d0ac";
  ctx.fillRect(135, 360, 170, 150);
  ctx.fillStyle = "#93c2cc";
  ctx.fillRect(340, 270, 62, 530);
  function path(points: number[][], color: string, width: number) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    ctx.stroke();
  }
  for (const x of [114, 232, 306, 445, 586])
    path(
      [
        [x, 270],
        [x, 800],
      ],
      "#fffdf5",
      18,
    );
  for (const y of [342, 534, 728])
    path(
      [
        [40, y],
        [680, y],
      ],
      "#fffdf5",
      22,
    );
  const direct = [
    [114, 534],
    [586, 534],
  ];
  if (count === 4 && !route) {
    label("?", 336, 568, 98);
  } else {
    if (detour) {
      ctx.setLineDash([10, 16]);
      path(direct, "#77746b", 10);
      ctx.setLineDash([]);
      path(
        [
          [114, 534],
          [232, 534],
          [232, 728],
          [445, 728],
          [445, 534],
          [586, 534],
        ],
        red,
        20,
      );
      label("Closed", 305, 483, 42, red);
      label("×", 349, 557, 70, red);
    } else path(direct, green, 20);
  }
  for (const x of [114, 586]) {
    ctx.beginPath();
    ctx.arc(x, 534, 23, 0, Math.PI * 2);
    ctx.fillStyle = green;
    ctx.fill();
  }
  label("Home", 58, 462, 38);
  label("Café", 538, 462, 38);
  ctx.restore();
  label(
    route
      ? detour
        ? "Thursday  ·  2.4 km"
        : "Monday  ·  1.2 km"
      : count === 4
        ? "Compare the routes"
        : "Via the footbridge",
    50,
    899,
    51,
  );
  walks.slice(0, count).forEach(({ day, minutes }, i) => {
    const y = 1010 + 100 * i;
    const color = i === 3 ? red : green;
    label(day, 48, y, 39, color);
    label(minutes + " min", 539, y, 39, color);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(298, y - 24, minutes * 9, 19, 10);
    ctx.fill();
  });
  ctx.fillStyle = "#191f1b";
  ctx.fillRect(235, 1418, 250, 10);
  ctx.restore();
}

export function drawCafe(ctx: CanvasRenderingContext2D, answered: boolean) {
  ctx.save();
  ctx.fillStyle = "#f7f3e9";
  ctx.fillRect(0, 0, 720, 1460);
  function text(line: string, y: number, size = 44) {
    ctx.fillStyle = "#253f36";
    ctx.textAlign = "center";
    ctx.font = size + "px Arial";
    ctx.fillText(line, 360, y, 650);
  }
  ctx.fillStyle = "#171918";
  ctx.beginPath();
  ctx.roundRect(254, 25, 212, 55, 28);
  ctx.fill();
  for (const [count, y] of [
    [2, 400],
    [8, 960],
  ]) {
    text(count === 2 ? "Last week · Quiet" : "Today · Music playing", y - 217);
    ctx.fillStyle = "#e2c7a6";
    ctx.beginPath();
    ctx.arc(360, y, 120, 0, Math.PI * 2);
    ctx.fill();
    text(count + " people", y + 14, 38);
    for (let i = 0; i < count; i++) {
      const angle = (i * 2 * Math.PI) / count;
      ctx.fillStyle = i === 0 ? "#ab4726" : "#315749";
      ctx.beginPath();
      ctx.arc(
        360 + 168 * Math.cos(angle),
        y + 168 * Math.sin(angle),
        29,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  }
  if (answered) {
    text("“I can barely hear you.", 1280);
    text("Can we move?”", 1340);
  }
  ctx.restore();
}
