"use client";

import { useEffect, useRef } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { watchSceneTheme } from "../../lib/scene-theme";

function drawChat(ctx: CanvasRenderingContext2D, message: string | null) {
  ctx.fillStyle = "#f7f6f1";
  ctx.fillRect(0, 0, 720, 1460);
  function text(
    value: string,
    x: number,
    y: number,
    size = 41,
    color = "#252b29",
  ) {
    ctx.fillStyle = color;
    ctx.font = "" + size + "px Arial";
    ctx.fillText(value, x, y, 615);
  }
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
  text("3:10", 60, 70, 32);
  rect(260, 26, 200, 55, 32, "#0b0c0c");
  rect(586, 46, 68, 26, 8, "#242925");
  text("‹", 38, 192, 68);
  rect(112, 114, 106, 106, 53, "#895d48");
  text("M", 145, 184, 46, "white");
  text("Maya", 245, 185, 48);
  rect(0, 250, 720, 2, 0, "#dedbd3");
  text("Today", 305, 337, 36, "#686968");
  rect(32, 395, 468, 106, 44, "#e6e4df");
  text("Coffee at three?", 66, 462);
  rect(134, 548, 554, 110, 44, "#265c51");
  text("I’m here. Got us a table.", 165, 618, 41, "white");
  text("Read 3:02", 495, 714, 36, "#535b58");
  if (message) {
    rect(76, 786, 612, 108, 44, "#265c51");
    text(message, 100, 854, 41, "white");
    rect(32, 950, 570, 182, 44, "#e6e4df");
    text("I’m on the terrace!", 65, 1022);
    text("I thought we said outside.", 65, 1081);
  }
  rect(40, 1250, 640, 105, 55, "#eae8e2");
  text("Message", 90, 1317, 38, "#777873");
  rect(232, 1420, 256, 10, 5, "#202322");
}

type ScreenPainter = (ctx: CanvasRenderingContext2D) => void;

export default function CafeScene({
  message = null,
  paint,
  closeUp,
  cover,
  showBook = false,
}: {
  message?: string | null;
  paint?: ScreenPainter;
  closeUp?: boolean;
  cover?: ScreenPainter;
  showBook?: boolean;
}) {
  const hasCover = !!cover;
  const host = useRef<HTMLDivElement>(null);
  const update = useRef<
    (
      paint: ScreenPainter,
      closeUp: boolean,
      book: boolean,
      page?: ScreenPainter,
    ) => void
  >(() => {});
  useEffect(() => {
    const el = host.current!;
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({ antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    el.appendChild(renderer.domElement);
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(44, 1, 0.1, 160);
    const sun = new T.DirectionalLight("#ffe2b8", 3.1);
    sun.position.set(-25, 32, -14);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, {
      left: -25,
      right: 25,
      top: 25,
      bottom: -25,
    });
    sun.shadow.normalBias = 0.025;
    sun.shadow.radius = 4;
    scene.add(sun, new T.HemisphereLight("#e1eeff", "#c49b78", 1.55));
    const stop = watchSceneTheme(scene, renderer);
    function surface(w: number, h: number) {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const map = new T.CanvasTexture(c);
      map.colorSpace = T.SRGBColorSpace;
      map.anisotropy = 4;
      return { ctx: c.getContext("2d")!, map };
    }
    const wood = surface(2048, 2048);
    const grain = wood.ctx;
    grain.fillStyle = "#996038";
    grain.fillRect(0, 0, 2048, 2048);
    for (let i = 0; i < 18000; i++) {
      const y = Math.random() * 2048,
        x = Math.random() * 2400 - 400;
      grain.strokeStyle = i % 2 ? "#40180522" : "#fbd39d33";
      grain.lineWidth = Math.random() * 2;
      grain.beginPath();
      grain.moveTo(x, y);
      grain.bezierCurveTo(
        x + 120,
        y + 5,
        x + 260,
        y - 8,
        x + Math.random() * 670,
        y + 3,
      );
      grain.stroke();
    }
    for (let y = 130; y < 2048; y += 480) {
      grain.fillStyle = "#34190688";
      grain.fillRect(0, y, 2048, 3);
    }
    wood.map.wrapS = wood.map.wrapT = T.RepeatWrapping;
    wood.map.repeat.set(4, 4);
    const material = (color: string, roughness = 0.6) =>
      new T.MeshStandardMaterial({ color, roughness });
    function add(
      g: T.BufferGeometry,
      m: T.Material,
      x: number,
      y: number,
      z: number,
      parent: T.Object3D = scene,
    ) {
      const mesh = new T.Mesh(g, m);
      mesh.position.set(x, y, z);
      mesh.castShadow = mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }
    const table = add(
      new T.PlaneGeometry(180, 180),
      new T.MeshStandardMaterial({
        map: wood.map,
        bumpMap: wood.map,
        bumpScale: 0.035,
      }),
      0,
      0,
      0,
    );
    table.rotation.x = -Math.PI / 2;
    table.rotation.z = 0.19;
    table.castShadow = false;
    const black = material("#151719", 0.21),
      ivory = material("#f6ead5", 0.2),
      brass = material("#c89f60", 0.23);
    const phone = new T.Group();
    scene.add(phone);
    phone.rotation.y = -0.095;
    add(
      new RoundedBoxGeometry(7.45, 0.84, 15.2, 6, 0.38),
      black,
      0,
      0.43,
      0,
      phone,
    );
    const screen = surface(720, 1460);
    const shape = new T.Shape();
    shape.moveTo(-3.02, -7.3);
    shape.lineTo(3.02, -7.3);
    shape.quadraticCurveTo(3.6, -7.3, 3.6, -6.72);
    shape.lineTo(3.6, 6.72);
    shape.quadraticCurveTo(3.6, 7.3, 3.02, 7.3);
    shape.lineTo(-3.02, 7.3);
    shape.quadraticCurveTo(-3.6, 7.3, -3.6, 6.72);
    shape.lineTo(-3.6, -6.72);
    shape.quadraticCurveTo(-3.6, -7.3, -3.02, -7.3);
    const face = new T.ShapeGeometry(shape);
    const uv = face.attributes.uv;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(i, uv.getX(i) / 7.2 + 0.5, uv.getY(i) / 14.6 + 0.5);
    add(
      face,
      new T.MeshBasicMaterial({ map: screen.map }),
      0,
      0.86,
      0,
      phone,
    ).rotation.x = -Math.PI / 2;
    for (const z of [-4, -2])
      add(
        new RoundedBoxGeometry(0.16, 0.27, 1.45, 3, 0.06),
        black,
        -3.74,
        0.45,
        z,
        phone,
      );
    // Revolve the ceramic profile around the coffee.
    const cup = new T.Group();
    scene.add(cup);
    cup.position.set(-10, 0, -6);
    cup.rotation.y = 2.5;
    const profile = [
      [0, 0],
      [2.6, 0],
      [2.85, 0.25],
      [3.44, 2],
      [3.8, 5.9],
      [3.76, 6.05],
      [3.59, 6.05],
      [3.53, 5.95],
      [3.26, 2],
      [0, 1],
    ];
    add(
      new T.LatheGeometry(
        profile.map(([x, y]) => new T.Vector2(x, y)),
        96,
      ),
      ivory,
      0,
      0,
      0,
      cup,
    );
    add(
      new T.TorusGeometry(1.52, 0.39, 20, 60),
      ivory,
      4,
      3.5,
      0,
      cup,
    ).scale.y = 1.15;
    const brew = surface(512, 512);
    const crema = brew.ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
    ["#311808", "#50260f", "#a76732", "#e0a85e"].forEach((v, i) =>
      crema.addColorStop([0, 0.83, 0.95, 1][i], v),
    );
    brew.ctx.fillStyle = crema;
    brew.ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 800; i++) {
      const a = Math.random() * Math.PI * 2,
        r = 248 - Math.random() ** 3 * 33;
      brew.ctx.fillStyle = i % 3 ? "#532a1366" : "#ffdfa477";
      brew.ctx.beginPath();
      brew.ctx.arc(
        256 + r * Math.cos(a),
        256 + r * Math.sin(a),
        Math.random() * 4,
        0,
        7,
      );
      brew.ctx.fill();
    }
    add(
      new T.CircleGeometry(3.51, 96),
      new T.MeshStandardMaterial({ map: brew.map, roughness: 0.18 }),
      0,
      5.23,
      0,
      cup,
    ).rotation.x = -Math.PI / 2;
    const book = new T.Group();
    book.position.set(13, 0, -4);
    book.rotation.y = 0.31;
    scene.add(book);
    add(new RoundedBoxGeometry(13, 1.1, 20, 4, 0.14), ivory, 0, 0.56, 0, book);
    add(
      new RoundedBoxGeometry(13.4, 0.21, 20.4, 4, 0.1),
      material("#264337"),
      0,
      1.2,
      0,
      book,
    );
    add(
      new T.CylinderGeometry(0.43, 0.43, 14, 40),
      black,
      -4,
      1.74,
      1,
      book,
    ).rotation.x = Math.PI / 2;
    for (const z of [-5.8, -1.5, -1.2, 7.8])
      add(
        new T.CylinderGeometry(0.45, 0.45, 0.16, 40),
        brass,
        -4,
        1.74,
        z,
        book,
      ).rotation.x = Math.PI / 2;
    add(
      new RoundedBoxGeometry(0.17, 0.17, 3.7, 3, 0.06),
      brass,
      -4,
      2.2,
      -3.9,
      book,
    );
    const paper = hasCover ? surface(720, 1100) : null;
    if (paper) {
      add(
        new T.PlaneGeometry(13.2, 20.1),
        new T.MeshStandardMaterial({ map: paper.map }),
        0,
        1.31,
        0,
        book,
      ).rotation.x = -Math.PI / 2;
    }
    let pan = 0,
      destination = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      zoom = 0,
      target = 0,
      angle = 0,
      drag: number | null = null;
    const canvas = renderer.domElement;
    function render() {
      frame = 0;
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h) return;
      zoom = reduced.matches ? target : zoom + (target - zoom) * 0.09;
      const mobile = matchMedia("(max-width:800px)").matches;
      const distance = Math.max(mobile ? 29 : 26, (13 * h) / w) - zoom * 2;
      pan = reduced.matches ? destination : pan + (destination - pan) * 0.09;
      camera.position.set(
        angle + 13 * pan,
        distance + pan * 7,
        10 - zoom * 4 - pan * 5,
      );
      camera.lookAt(13 * pan, 0, -4 * pan);
      camera.aspect = w / h;
      camera.setViewOffset(
        w,
        h,
        mobile ? 0 : w * 0.215,
        mobile ? h * 0.04 : 0,
        w,
        h,
      );
      renderer.render(scene, camera);
      if (
        Math.abs(target - zoom) > 0.001 ||
        Math.abs(destination - pan) > 0.001
      )
        request();
    }
    function request() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    update.current = (draw, zoomIn, focusBook, page) => {
      if (paper && page) {
        page(paper.ctx);
        paper.map.needsUpdate = true;
      }
      destination = focusBook ? 1 : 0;
      draw(screen.ctx);
      screen.map.needsUpdate = true;
      target = zoomIn ? 1 : 0;
      request();
    };
    const observer = new ResizeObserver(() => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      request();
    });
    observer.observe(el);
    const theme = new MutationObserver(request);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    canvas.onpointerdown = (e) => {
      drag = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointermove = (e) => {
      if (drag === null) return;
      angle = T.MathUtils.clamp(angle + (drag - e.clientX) * 0.035, -6, 6);
      drag = e.clientX;
      request();
    };
    canvas.onlostpointercapture = () => {
      drag = null;
    };
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      theme.disconnect();
      stop();
      scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      sun.shadow.dispose();
      paper?.map.dispose();
      wood.map.dispose();
      brew.map.dispose();
      screen.map.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [hasCover]);
  useEffect(() => {
    update.current(
      paint ?? ((ctx) => drawChat(ctx, message)),
      closeUp ?? !!message,
      showBook,
      cover,
    );
  }, [message, paint, closeUp, showBook, cover]);
  return <div className="cafe-view" ref={host} aria-hidden="true" />;
}
