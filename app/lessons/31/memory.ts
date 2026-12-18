export const stops = [
  {
    place: "Front door",
    item: "Lemon",
    cue: "Turn the handle. It’s a giant lemon. Cold juice runs down your wrist as you squeeze it.",
  },
  {
    place: "Shoe rack",
    item: "Bread",
    cue: "Slide your feet into two warm loaves. Hear the crust crack under your heels.",
  },
  {
    place: "Sofa",
    item: "Eggs",
    cue: "Lift a cushion. A row of eggs rolls into the dip where you usually sit.",
  },
  {
    place: "Kitchen sink",
    item: "Milk",
    cue: "Turn on the tap. A stream of milk fills the sink and foams over the edge.",
  },
  {
    place: "Dining table",
    item: "Bananas",
    cue: "Pull out a chair. The table legs are bending like ripe bananas. Catch the plates before they slide.",
  },
];

export function screen(
  ctx: CanvasRenderingContext2D,
  index: number,
  visible: boolean,
  done: boolean,
) {
  ctx.save();
  const ink = "#234b42";
  function box(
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
  function label(value: string, y: number, size: number, x = 62, color = ink) {
    ctx.font = size + "px Arial";
    ctx.fillStyle = color;
    ctx.fillText(value, x, y, 590);
  }
  function oval(
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
    rotation = 0,
  ) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, rotation, 0, Math.PI * 2);
    ctx.fill();
  }
  box(0, 0, 720, 1460, 0, "#f6f1e6");
  box(255, 25, 210, 55, 29, "#17191b");
  label("9:15", 69, 34);
  box(585, 44, 70, 25, 7, ink);
  label(
    done ? "Memory palace" : index < 0 ? "Shopping list" : stops[index].place,
    224,
    69,
  );
  if (index < 0 || done) {
    stops.forEach(({ place, item }, i) => {
      const y = 400 + i * 182;
      label("0" + (i + 1), y, 38, 62, "#965137");
      label(done ? place : item, y, 51, 156);
      box(62, y + 64, 596, 2, 0, "#d6c9b6");
    });
  } else {
    label("STOP  0" + (index + 1) + "  /  05", 319, 35);
    box(58, 415, 604, 606, 36, "#e7dfce");
    if (!visible) {
      ctx.textAlign = "center";
      label("?", 801, 224, 360, "#876849");
    } else {
      switch (index) {
        case 0:
          oval(360, 744, 188, 130, "#ebaf26", -0.45);
          oval(322, 707, 139, 90, "#f5c944", -0.45);
          oval(433, 563, 82, 32, ink, 0.4);
          oval(268, 685, 44, 13, "#fff0a4", -0.6);
          break;
        case 1:
          box(150, 597, 420, 245, 110, "#b9682c");
          box(157, 593, 406, 208, 98, "#db9046");
          for (let i = 0; i < 3; i++)
            oval(263 + i * 99, 665, 16, 65, "#f8ce83", 0.46);
          break;
        case 2:
          for (const x of [239, 375, 485]) {
            const y = x === 375 ? 638 : 764;
            oval(x, y + 9, 77, 109, "#cbbc9d", 0.22);
            oval(x, y, 77, 109, "#fff9eb", 0.22);
          }
          break;
        case 3:
          box(234, 571, 252, 352, 9, "#fffcf1");
          box(234, 571, 252, 94, 5, "#81a7ad");
          box(234, 775, 252, 148, 5, "#38697b");
          box(254, 524, 212, 48, 8, "#38697b");
          label("MILK", 742, 59, 291);
          break;
        case 4:
          for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(178, 683 + i * 40);
            ctx.quadraticCurveTo(445, 900 + i * 48, 517, 545 + i * 22);
            ctx.lineWidth = 55;
            ctx.lineCap = "round";
            ctx.strokeStyle = ["#ca8c19", "#e8b52c", "#ffd75e"][i];
            ctx.stroke();
          }
          box(504, 504, 37, 77, 12, "#876849");
          break;
      }
      ctx.textAlign = "center";
      label(stops[index].item, 1140, 65, 360);
    }
    stops.forEach((_, i) =>
      box(64 + i * 121, 1260, 105, 12, 6, i <= index ? ink : "#d3c7b5"),
    );
  }
  box(230, 1416, 260, 11, 5, "#202522");
  ctx.restore();
}
export function notebook(ctx: CanvasRenderingContext2D, done: boolean) {
  ctx.fillStyle = "#f8eed9";
  ctx.fillRect(0, 0, 720, 1100);
  if (!done) return;
  ctx.fillStyle = "#243e35";
  ctx.font = "48px Georgia";
  ctx.fillText("My route", 180, 120);
  stops.forEach(({ place, item }, i) => {
    const y = 222 + i * 174;
    ctx.fillStyle = "#965137";
    ctx.font = "bold 29px Arial";
    ctx.fillText(place.toUpperCase(), 187, y);
    ctx.fillStyle = "#213e37";
    ctx.font = "italic 43px Georgia";
    ctx.fillText(item, 187, y + 64);
  });
}
