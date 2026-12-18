"use client";

import { useEffect, useRef } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { watchSceneTheme } from "../../lib/scene-theme";

import { grain } from "../wood-grain";

export default function Jersey({ corrected }: { corrected: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const draw = useRef<(value: boolean) => void>(() => {});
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
    const canvas = renderer.domElement;
    el.appendChild(canvas);
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(38, 1, 0.1, 140);
    const sun = new T.DirectionalLight("#ffe1b6", 3.2);
    sun.position.set(-9, 15, -7);
    sun.castShadow = true;
    Object.assign(sun.shadow.camera, {
      left: -14,
      right: 14,
      top: 14,
      bottom: -14,
    });
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.normalBias = 0.018;
    sun.shadow.radius = 3;
    scene.add(sun, new T.HemisphereLight("#f1f6ff", "#c9a589", 1.6));
    const stop = watchSceneTheme(scene, renderer);
    const mat = (color: string, roughness = 0.65) =>
      new T.MeshStandardMaterial({ color, roughness });
    function add(
      g: T.BufferGeometry,
      m: T.Material,
      x: number,
      y: number,
      z: number,
      parent: T.Object3D = scene,
    ) {
      const obj = new T.Mesh(g, m);
      obj.position.set(x, y, z);
      obj.castShadow = obj.receiveShadow = true;
      parent.add(obj);
      return obj;
    }
    function box(
      w: number,
      h: number,
      d: number,
      r: number,
      m: T.Material,
      x: number,
      y: number,
      z: number,
      parent?: T.Object3D,
    ) {
      return add(new RoundedBoxGeometry(w, h, d, 3, r), m, x, y, z, parent);
    }
    const map = grain();
    map.repeat.set(4, 4);
    const wood = new T.MeshStandardMaterial({
      map,
      color: "#ae7958",
      bumpMap: map,
      bumpScale: 0.025,
    });
    const top = add(new T.PlaneGeometry(100, 100), wood, 0, 0, 0);
    top.rotation.x = -Math.PI / 2;
    top.rotation.z = 0.16;
    top.castShadow = false;
    const fabric = document.createElement("canvas");
    fabric.width = fabric.height = 1024;
    const ctx = fabric.getContext("2d")!;
    const texture = new T.CanvasTexture(fabric);
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = 4;
    function print(number: string) {
      ctx.clearRect(0, 0, 1024, 1024);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(403, 60);
      ctx.quadraticCurveTo(512, 143, 621, 60);
      for (const [x, y] of [
        [812, 117],
        [1005, 339],
        [866, 453],
        [780, 355],
        [795, 968],
        [229, 968],
        [244, 355],
        [158, 453],
        [19, 339],
        [212, 117],
      ])
        ctx.lineTo(x, y);
      ctx.closePath();
      ctx.clip();
      ctx.fillStyle = "#174840";
      ctx.fillRect(0, 0, 1024, 1024);
      ctx.fillStyle = "#ffffff09";
      for (let i = 0; i < 1024; i += 58) ctx.fillRect(i, 0, 29, 1024);
      ctx.fillStyle = "#050f1422";
      for (let i = 0; i < 1024; i += 4) ctx.fillRect(0, i, 1024, 1);
      ctx.strokeStyle = "#e7bf77";
      ctx.lineWidth = 32;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(392, 54);
      ctx.quadraticCurveTo(512, 192, 632, 54);
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = "#fff0cb";
      ctx.font = "bold 84px Arial";
      ctx.fillText("A L I", 512, 307);
      ctx.font = "900 420px Arial";
      ctx.fillText(number, 512, 701, 470);
      ctx.font = "bold 24px Arial";
      ctx.fillText("R I V E R S I D E   F C", 512, 854);
      ctx.restore();
      texture.needsUpdate = true;
    }
    const cloth = new T.PlaneGeometry(12, 12, 128, 128);
    const points = cloth.attributes.position;
    for (let i = 0; i < points.count; i++) {
      const x = points.getX(i),
        y = points.getY(i);
      const fold = 0.5 + 0.5 * Math.sin(4 * x + 0.7 * y + Math.sin(y));
      points.setZ(
        i,
        0.09 +
          fold * fold * (0.04 + 0.23 * Math.min(1, (x * x + y * y) / 30)) +
          0.03 * Math.sin(x * 7 - y),
      );
    }
    cloth.computeVertexNormals();
    const shirt = add(
      cloth,
      new T.MeshStandardMaterial({
        map: texture,
        alphaTest: 0.5,
        roughness: 0.94,
        side: T.DoubleSide,
      }),
      0,
      0,
      0,
    );
    shirt.rotation.x = -Math.PI / 2;
    shirt.rotation.z = 0.05;
    const gold = mat("#c59952", 0.28),
      ink = mat("#1a2120"),
      paper = mat("#efe4cb");
    const marker = new T.Group();
    scene.add(marker);
    marker.position.set(5.2, 0.25, 2.5);
    marker.rotation.y = -0.29;
    add(
      new T.CylinderGeometry(0.23, 0.23, 4.25, 32),
      ink,
      0,
      0,
      0,
      marker,
    ).rotation.x = Math.PI / 2;
    for (const z of [-1.86, -0.92, -0.81, 2.04])
      add(
        new T.CylinderGeometry(0.24, 0.24, 0.06, 32),
        gold,
        0,
        0,
        z,
        marker,
      ).rotation.x = Math.PI / 2;
    box(0.09, 0.1, 1, 0.04, gold, 0, 0.23, -1.39, marker);
    const swatches = new T.Group();
    scene.add(swatches);
    swatches.position.set(-6.6, 0, 5);
    [paper, mat("#913e31"), mat("#c09250"), mat("#284453")].forEach((m, i) => {
      const a = 0.12 + i * 0.24;
      box(
        1.63,
        0.07,
        4.2,
        0.03,
        m,
        -1.55 * Math.sin(a),
        0.05 + i * 0.08,
        -1.55 * Math.cos(a),
        swatches,
      ).rotation.y = a;
    });
    add(new T.CylinderGeometry(0.14, 0.1, 0.1, 24), gold, 0, 0.37, 0, swatches);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      progress = 0,
      angle = 0,
      start: number | null = null;
    function request() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function render(time: number) {
      frame = 0;
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h) return;
      const dt = Math.min(0.05, (time - last) / 1000);
      last = time;
      progress = reduced.matches ? 0 : Math.max(0, progress - dt);
      const mobile = matchMedia("(max-width:800px)").matches;
      const distance =
        Math.max(mobile ? 23 : 21, ((mobile ? 20 : 39) * h) / w) *
        (1 - 0.1 * Math.sin(progress * Math.PI));
      camera.position.set(angle, distance, 4.6);
      camera.lookAt(0, 0, 0);
      camera.setViewOffset(
        w,
        h,
        mobile ? 0 : w * 0.24,
        mobile ? h * 0.055 : 0,
        w,
        h,
      );
      renderer.render(scene, camera);
      if (progress > 0) request();
    }
    draw.current = (value) => {
      print(value ? "21" : "12");
      progress = value ? 1 : 0;
      request();
    };
    canvas.onpointerdown = (e) => {
      start = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointermove = (e) => {
      if (start === null) return;
      angle = T.MathUtils.clamp(angle + (start - e.clientX) * 0.04, -7, 7);
      start = e.clientX;
      request();
    };
    canvas.onlostpointercapture = () => {
      start = null;
    };
    const size = new ResizeObserver(() => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      request();
    });
    size.observe(el);
    const theme = new MutationObserver(request);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      theme.disconnect();
      stop();
      scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      sun.shadow.dispose();
      texture.dispose();
      map.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);
  useEffect(() => draw.current(corrected), [corrected]);
  return (
    <div
      className="cafe-view"
      ref={host}
      role="img"
      aria-label={`Ali’s green football shirt preview with number ${corrected ? 21 : 12}.`}
    />
  );
}
