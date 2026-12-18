// The fracture stays in screen space when the phone switches to the camera.
function fracture(ctx: CanvasRenderingContext2D) {
  const paths = [
    [668, 532, 613, 542, 537, 517, 474, 535, 419, 490, 332, 446, 201, 321],
    [668, 532, 597, 638, 511, 692, 479, 794, 394, 913, 363, 1070],
    [668, 532, 650, 456, 591, 410, 565, 321, 502, 240, 486, 132],
    [668, 532, 686, 639, 667, 704, 698, 809, 685, 897],
    [668, 532, 716, 416],
    [668, 532, 720, 550],
    [668, 532, 720, 618],
    [668, 532, 581, 576, 544, 612, 449, 630, 354, 719, 189, 787, 0, 981],
    [597, 638, 570, 746, 517, 829],
    [537, 517, 504, 454, 436, 417],
    [650, 456, 668, 389, 641, 295],
    [449, 630, 393, 604, 293, 626],
    [613, 542, 625, 493, 660, 489, 700, 514, 693, 567, 639, 578, 613, 542],
  ];
  ctx.save();
  ctx.lineJoin = "round";
  paths.forEach((points, index) => {
    ctx.beginPath();
    for (let i = 0; i < points.length; i += 2)
      ctx.lineTo(points[i], points[i + 1]);
    ctx.strokeStyle = "#0b1821bb";
    ctx.lineWidth = index < 8 ? 6 : 3;
    ctx.stroke();
    ctx.strokeStyle = "#ffffffde";
    ctx.lineWidth = index < 8 ? 3 : 1.5;
    ctx.save();
    ctx.translate(-2, 2);
    ctx.stroke();
    ctx.restore();
  });
  ctx.restore();
}

export function lockScreen(ctx: CanvasRenderingContext2D) {
  ctx.save();
  const sky = ctx.createLinearGradient(0, 0, 0, 1460);
  sky.addColorStop(0, "#1c3448");
  sky.addColorStop(0.37, "#dd8f67");
  sky.addColorStop(0.6, "#ffdb92");
  sky.addColorStop(1, "#233a41");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 720, 1460);
  ctx.fillStyle = "#ffe3ae";
  ctx.beginPath();
  ctx.arc(247, 700, 106, 0, Math.PI * 2);
  ctx.fill();
  ["#bd7354", "#93544a", "#663f40", "#38414a", "#182d37"].forEach(
    (shade, i) => {
      ctx.fillStyle = shade;
      ctx.beginPath();
      ctx.moveTo(0, 1460);
      for (let x = 0; x <= 720; x += 3)
        ctx.lineTo(
          x,
          795 +
            i * 106 +
            92 * Math.sin(x / 145 + i * 2) +
            22 * Math.cos(x / 42 + i) +
            6 * Math.cos(x / 7) +
            3 * Math.sin(x),
        );
      ctx.lineTo(720, 1460);
      ctx.fill();
    },
  );
  ctx.fillStyle = "#fff5df";
  ctx.textAlign = "center";
  ctx.font = "42px Arial";
  ctx.fillText("Saturday", 360, 196);
  ctx.font = "154px Arial";
  ctx.fillText("5:18", 360, 361);
  ctx.restore();
  finish(ctx);
}

export function timerScreen(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.fillStyle = "#111519";
  ctx.fillRect(0, 0, 720, 1460);
  ctx.fillStyle = "#fff6e6";
  ctx.textAlign = "center";
  ctx.font = "42px Arial";
  ctx.fillText("Camera timer", 360, 246);
  for (const [i, time] of ["Off", "3 seconds", "10 seconds"].entries()) {
    ctx.fillStyle = i === 2 ? "#f7cf79" : "#363a3e";
    ctx.beginPath();
    ctx.roundRect(80, 378 + i * 215, 560, 139, 70);
    ctx.fill();
    ctx.fillStyle = i === 2 ? "#171819" : "white";
    ctx.fillText(time, 360, 464 + i * 215);
  }
  ctx.restore();
  finish(ctx);
}
function finish(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.fillStyle = "#050607";
  ctx.beginPath();
  ctx.roundRect(253, 24, 214, 55, 32);
  ctx.fill();
  ctx.fillStyle = "white";
  ctx.fillRect(233, 1416, 254, 9);
  fracture(ctx);
  ctx.restore();
}

export function paperback(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#ead5a8";
  ctx.fillRect(0, 0, 720, 1100);
  ctx.fillStyle = "#8c422c";
  ctx.fillRect(0, 0, 41, 1100);
  ctx.fillStyle = "#263f3e";
  ctx.textAlign = "center";
  ctx.font = "76px Georgia";
  ctx.fillText("The Quiet", 405, 194);
  ctx.fillText("Harbour", 405, 284);
  ctx.fillRect(230, 341, 350, 3);
  for (let i = 0; i < 15; i++) {
    ctx.strokeStyle = "#7d391421";
    ctx.lineWidth = 3 + (i % 4);
    ctx.beginPath();
    ctx.arc(
      463 + 5 * Math.sin(i),
      690 + 6 * Math.cos(i),
      171 + i * 0.55,
      i * 0.25,
      i * 0.25 + 4.8,
    );
    ctx.stroke();
  }
  ctx.fillStyle = "#87401265";
  for (let i = 1; i <= 9; i++) {
    ctx.beginPath();
    ctx.arc(
      264 + i * 4,
      786 + Math.sin(i * 4) * 39,
      2 + (i % 5),
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
  ctx.fillStyle = "#263f3e";
  ctx.font = "32px Georgia";
  ctx.fillText("A   N O V E L", 405, 1000);
}
