export function karaoke(ctx: CanvasRenderingContext2D, step: number) {
  const settings = step === 3 || step === 4;
  const playing = step >= 5;
  ctx.save();
  const bg = ctx.createLinearGradient(0, 0, 1200, 675);
  bg.addColorStop(0, playing ? "#10504c" : "#342442");
  bg.addColorStop(1, playing ? "#18212a" : "#131629");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1200, 675);
  function line(
    value: string,
    x: number,
    y: number,
    size: number,
    color = "#fff7eb",
  ) {
    ctx.fillStyle = color;
    ctx.font = size + "px Arial";
    ctx.fillText(value, x, y, 1060);
  }
  line(settings ? "Sound output" : "Saturday karaoke", 74, 114, 66);
  if (settings) {
    ["TV speakers", "Blue headphones"].forEach((label, i) => {
      ctx.fillStyle = i ? "#f4d59f" : "#ffffff19";
      ctx.beginPath();
      ctx.roundRect(70, 183 + i * 156, 1060, 125, 26);
      ctx.fill();
      line(label, 120, 267 + i * 156, 60, i ? "#26213a" : "white");
      if (i) line("✓", 1000, 425, 64, "#26213a");
    });
  } else {
    for (let i = 0; i < 61; i++) {
      const h = 28 + Math.abs(Math.sin(i * 0.43) * Math.cos(i * 0.17)) * 197;
      ctx.fillStyle = i < (playing ? 43 : 21) ? "#ffcb85" : "#ffffff4a";
      ctx.beginPath();
      ctx.roundRect(78 + i * 17, 304 - h / 2, 10, h, 5);
      ctx.fill();
    }
    line(playing ? "TV speakers" : "Now playing", 78, 489, 58, "#f6d3a7");
    line(playing ? "02:21" : "01:06", 78, 577, 45);
  }
  ctx.restore();
}
