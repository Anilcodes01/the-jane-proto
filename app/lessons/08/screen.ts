export function paintScreen(ctx: CanvasRenderingContext2D, step: number) {
  ctx.save();
  ctx.fillStyle = "#152523";
  ctx.fillRect(0, 0, 1200, 675);
  function text(
    value: string,
    x: number,
    y: number,
    size: number,
    color = "#fffbed",
  ) {
    ctx.fillStyle = color;
    ctx.font = size + "px Arial";
    ctx.fillText(value, x, y);
  }
  if (step < 5) {
    const sky = ctx.createLinearGradient(0, 0, 0, 490);
    sky.addColorStop(0, "#152c49");
    sky.addColorStop(0.62, "#b16963");
    sky.addColorStop(1, "#f8b074");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1200, 490);
    ctx.fillStyle = "#ffdeaa";
    ctx.beginPath();
    ctx.arc(830, 281, 81, 0, Math.PI * 2);
    ctx.fill();
    for (let layer = 0; layer < 3; layer++) {
      ctx.fillStyle = ["#80575c", "#433d51", "#1c2635"][layer];
      ctx.beginPath();
      ctx.moveTo(0, 520);
      for (let x = 0; x <= 1200; x += 4)
        ctx.lineTo(
          x,
          323 +
            64 * layer +
            42 * Math.sin(x / 117 + layer * 2) +
            16 * Math.cos(x / 42) +
            4 * Math.sin(x),
        );
      ctx.lineTo(1200, 520);
      ctx.fill();
    }
    ctx.fillStyle = "#111925";
    ctx.fillRect(0, 465, 1200, 210);
    for (const x of [205, 1030]) {
      ctx.fillRect(x, 174, 9, 300);
      ctx.fillRect(x - 43, 190, 95, 6);
    }
    ctx.strokeStyle = "#111925";
    ctx.lineWidth = 4;
    for (const y of [180, 195]) {
      ctx.beginPath();
      ctx.moveTo(0, y + 17);
      ctx.lineTo(205, y);
      ctx.quadraticCurveTo(670, y + 158, 1030, y);
      ctx.lineTo(1200, y + 19);
      ctx.stroke();
    }
    ctx.fillStyle = "#0c1320";
    ctx.fillRect(340, 345, 175, 129);
    ctx.beginPath();
    ctx.moveTo(310, 349);
    ctx.lineTo(426, 268);
    ctx.lineTo(543, 349);
    ctx.fill();
    ctx.fillStyle = "#ffcc84";
    ctx.fillRect(368, 380, 42, 54);
    ctx.fillRect(437, 380, 42, 54);
    text("Ⅱ", 54, 87, 54);
    ctx.font = "96px Arial";
    text("Meet me at", 720 - ctx.measureText("Meet me at").width, 585, 96);
    text("six.", 768, 585, 96);
  } else {
    text("FRIDAY", 68, 105, 55, "#ecc28d");
    const lines =
      step === 5
        ? ["9:00 am   Groceries", "1:00 pm   Lunch", "+2 more"]
        : step === 6
          ? [
              "9:00 am   Groceries",
              "1:00 pm   Lunch",
              "4:00 pm   Pick up parcel",
              "6:30 pm   Guitar lesson",
            ]
          : [
              "From your teacher",
              "Confirmed for Saturday",
              "6:30 pm   Guitar lesson",
            ];
    lines.forEach((line, i) =>
      text(
        line,
        68,
        221 + i * 104,
        64,
        i === lines.length - 1 ? "#ffd699" : "#fffbed",
      ),
    );
  }
  ctx.restore();
}
