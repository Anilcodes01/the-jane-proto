export const guesses = [
  "I set it for the evening.",
  "I switched it off last night.",
  "I slept through it.",
];
export const checks = [
  "Open the alarm schedule.",
  "Check the volume first.",
  "Check the battery first.",
];
export const records = [
  "Checked the schedule",
  "Volume, then schedule",
  "Battery, then schedule",
];

export function phone(ctx: CanvasRenderingContext2D, view: number) {
  ctx.save();
  const sky = ctx.createLinearGradient(0, 0, 0, 1460);
  sky.addColorStop(0, "#173d47");
  sky.addColorStop(0.53, "#769995");
  sky.addColorStop(0.78, "#efb481");
  sky.addColorStop(1, "#b96750");
  ctx.fillStyle = view === 0 ? sky : "#152321";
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
    label: string,
    x: number,
    y: number,
    size: number,
    color = "#fff8e8",
  ) {
    ctx.font = size + "px Arial";
    ctx.fillStyle = color;
    ctx.fillText(label, x, y, 640);
  }
  rect(254, 24, 212, 55, 28, "#0a0b0b");
  rect(585, 39, 72, 32, 9, "#ffffff55");
  rect(589, 43, 51, 24, 7, "#fff8e8");
  if (!view) {
    ctx.textAlign = "center";
    text("Monday", 360, 235, 53);
    text("8:12", 360, 465, 222);
    ctx.fillStyle = "#ffe7ac";
    ctx.beginPath();
    ctx.arc(460, 986, 116, 0, 7);
    ctx.fill();
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = ["#855f53", "#464849", "#243c3d"][i];
      ctx.beginPath();
      ctx.moveTo(0, 1460);
      for (let x = 0; x <= 720; x += 3)
        ctx.lineTo(
          x,
          1100 +
            105 * i +
            91 * Math.sin(i * 2 + x / 185) +
            11 * Math.cos(x / 35) +
            3 * Math.sin(x),
        );
      ctx.lineTo(720, 1460);
      ctx.fill();
    }
  } else {
    text("8:12", 55, 70, 36);
    if (view === 1 || view === 4) {
      const fixed = view === 4;
      text("Alarms", 48, 263, 92);
      rect(36, 388, 648, 370, 40, "#253936");
      text("7:00", 75, 561, 127);
      text(fixed ? "AM" : "PM", 335, 560, 68, "#f6cc91");
      rect(515, 478, 122, 72, 36, "#67b789");
      rect(569, 483, 62, 62, 31, "white");
      text("Every day", 78, 673, 51);
      text(fixed ? "Tomorrow morning" : "This evening", 52, 880, 54, "#bcd5c5");
    } else {
      const volume = view === 2;
      text(volume ? "Alarm volume" : "Battery", 48, 290, 82);
      text(volume ? "65%" : "80%", 48, 580, 152);
      rect(50, 680, 620, 32, 16, "#48605b");
      rect(50, 680, 620 * (volume ? 0.65 : 0.8), 32, 16, "#c7e3c3");
    }
  }
  rect(237, 1414, 246, 10, 5, "white");
  ctx.restore();
}

export function journal(ctx: CanvasRenderingContext2D, answers: number[]) {
  ctx.save();
  ctx.fillStyle = "#f6edda";
  ctx.fillRect(0, 0, 720, 1100);
  ctx.fillStyle = "#263e34";
  ctx.font = "52px Georgia";
  ctx.fillText("Morning notes", 185, 117);
  const lines = [
    "Woke at 8:12 AM",
    guesses[answers[1]],
    records[answers[2]],
    "7 PM instead of 7 AM",
  ];
  ["OBSERVATION", "FIRST GUESS", "CHECK", "RESULT"].forEach((label, i) => {
    const y = 235 + 211 * i;
    ctx.font = "bold 28px Arial";
    ctx.fillStyle = "#975638";
    ctx.fillText(label, 187, y);
    ctx.fillStyle = "#bcab91";
    ctx.fillRect(185, y + 101, 488, 2);
    if (answers.length > i) {
      ctx.font = "italic 43px Georgia";
      ctx.fillStyle = "#233b35";
      ctx.fillText(lines[i], 186, y + 74, 485);
    }
  });
  ctx.restore();
}
