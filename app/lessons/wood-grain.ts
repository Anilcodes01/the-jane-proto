import * as T from "three";

export function grain() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#dda776";
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 8500; i++) {
    const x = Math.random() * 1300 - 300,
      y = Math.random() * 1024;
    ctx.strokeStyle = i % 2 ? "#71341230" : "#fff1d52b";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
      x + 90,
      y + 4,
      x + 180,
      y - 6,
      x + Math.random() * 420,
      y,
    );
    ctx.stroke();
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  return map;
}
