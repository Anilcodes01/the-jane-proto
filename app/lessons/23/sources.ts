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
    text("Morning mix", 225, 69);
    text("Shared playlist", 296, 39);
    rect(60, 380, 600, 600, 26, "#294e48");
    ctx.fillStyle = "#efaa69";
    ctx.beginPath();
    ctx.arc(360, 680, 198, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 18; i++)
      rect(60, 685 + i * 16, 600, i + 1, 0, "#294e48");
    text("Half Awake", 1100, 62);
    text(
      stage === 7 ? "Shared with you" : "First track · 4 mornings",
      1190,
      42,
    );
  } else if (stage === 3) {
    text("Porch history", 230, 69);
    text("Last 10 alerts at dawn", 315, 42);
    ["Cat", "Person", "Branch"].forEach((label, i) => {
      const count = [8, 1, 1][i],
        y = 500 + i * 230;
      text(label, y, 54);
      text(String(count), y, 54, 610);
      for (let j = 0; j < 10; j++)
        rect(
          60 + j * 61,
          y + 48,
          49,
          64,
          10,
          j < count ? "#2c6052" : "#dfdcd0",
        );
    });
  } else {
    const clear = stage >= 5;
    text("Front porch", 220, 67);
    text("Today  ·  Motion detected", 300, 40);
    ctx.save();
    rect(42, 380, 636, 650, 30, "#877a69");
    ctx.clip();
    ctx.translate(42, 380);
    for (let i = 0; i < 15; i++) {
      rect(0, i * 48, 636, 46, 0, i % 2 ? "#8e8375" : "#948777");
      rect((i % 3) * 136 + 110, i * 48, 3, 48, 0, "#635c51");
    }
    ctx.translate(330, 396);
    ctx.rotate(-0.13);
    rect(-275, -178, 550, 356, 12, "#4f483e");
    for (let i = -160; i < 170; i += 9) rect(-254, i, 508, 4, 1, "#70604b");
    if (clear) {
      ctx.rotate(0.27);
      ctx.shadowColor = "#211b18aa";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 12;
      rect(-170, -110, 340, 220, 2, "#efe6d3");
      ctx.shadowColor = "transparent";
      ctx.fillStyle = "#343632";
      ctx.font = "bold 33px Georgia";
      ctx.fillText("The Daily Post", -145, -60);
      rect(-145, -41, 290, 4, 0, "#45433d");
      rect(-145, -25, 125, 104, 0, "#888c81");
      for (let i = 0; i < 10; i++)
        rect(-8, -25 + 11 * i, 150 - (i % 3) * 12, 5, 1, "#77756c");
      ctx.translate(148, -102);
      ctx.rotate(-0.51);
      rect(-42, -340, 105, 335, 27, "#343c41");
      rect(-38, -30, 97, 105, 32, "#b77b56");
      for (let i = 0; i < 4; i++)
        rect(-37 + 24 * i, 46, 22, [72, 85, 78, 59][i], 11, "#b77b56");
      ctx.rotate(0.67);
      rect(-36, 14, 30, 76, 14, "#b77b56");
    } else {
      const shade = ctx.createRadialGradient(-90, -90, 98, -90, -90, 422);
      shade.addColorStop(0, "#171d21");
      shade.addColorStop(0.65, "#202527");
      shade.addColorStop(1, "#20252700");
      ctx.fillStyle = shade;
      ctx.fillRect(-650, -700, 1300, 1400);
    }
    ctx.restore();
    text(clear ? "05:42:03" : "05:42:00", 1125, 46);
    rect(60, 1190, 600, 10, 5, "#d6cfc2");
    rect(60, 1190, clear ? 460 : 20, 10, 5, "#24594e");
    text(
      stage === 2
        ? "History  ·  Dawn"
        : clear
          ? "3 seconds later"
          : "Motion preview",
      1310,
      40,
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
  ctx.fillText("At dawn", 180, 120);
  const rows = [
    ["USUAL CAUSE", "Cat in 8 of 10 clips"],
    ["WEAK CLUE", "A dark shape"],
    ["STRONG CLUE", "Hand with paper"],
    ["STILL OPEN", "Who left it?"],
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
