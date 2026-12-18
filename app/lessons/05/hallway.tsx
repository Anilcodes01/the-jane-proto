"use client";

import { useEffect, useRef } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { watchSceneTheme } from "../../lib/scene-theme";

import { grain } from "../wood-grain";

export default function Hallway({
  revealed,
  inspect,
  onMove,
}: {
  revealed: boolean;
  inspect: boolean;
  onMove?: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const draw = useRef<(show: boolean, close: boolean) => void>(() => {});
  const move = useRef(onMove);
  useEffect(() => {
    move.current = onMove;
  }, [onMove]);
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
    const green = mat("#2d574b", 0.32),
      gold = mat("#e4b86a", 0.24),
      paper = mat("#f8ead3"),
      red = mat("#b53521"),
      ink = mat("#4b4941");
    const profile = [
      [0, 0.01],
      [4.65, 0.01],
      [4.93, 0.1],
      [5.3, 0.65],
      [5.35, 0.83],
      [5.28, 0.9],
      [5.17, 0.87],
      [4.92, 0.47],
      [4.61, 0.27],
      [0, 0.27],
    ];
    add(
      new T.LatheGeometry(
        profile.map(([x, y]) => new T.Vector2(x, y)),
        120,
      ),
      green,
      0,
      0,
      0,
    );
    function ring(
      r: number,
      t: number,
      x: number,
      y: number,
      z: number,
      parent: T.Object3D = scene,
    ) {
      add(new T.TorusGeometry(r, t, 12, 96), gold, x, y, z, parent).rotation.x =
        Math.PI / 2;
    }
    ring(5.29, 0.033, 0, 0.895, 0);
    const key = new T.Group();
    scene.add(key);
    key.rotation.y = 0.24;
    ring(0.56, 0.055, -0.44, 0.38, 0, key);
    ring(0.42, 0.135, 0.39, 0.42, 0, key);
    box(2.05, 0.13, 0.38, 0.04, gold, 1.77, 0.38, 0, key);
    for (const x of [1.62, 1.93, 2.51, 2.72])
      box(0.17, 0.13, 0.31, 0.02, gold, x, 0.38, 0.26, key);
    box(1.98, 0.16, 1.18, 0.08, red, -1.89, 0.37, 0, key);
    ring(0.13, 0.04, -1.13, 0.46, 0, key);
    for (let i = 0; i < 10; i++)
      for (const z of [-0.47, 0.47])
        box(0.1, 0.01, 0.022, 0.004, paper, -2.67 + i * 0.16, 0.455, z, key);
    const mail = new T.Group();
    scene.add(mail);
    const envelope = box(7.6, 0.09, 4.1, 0.04, paper, 0, 0, 0, mail);
    box(1.08, 0.02, 1.25, 0.01, red, 2.9, 0.055, -1.09, mail);
    ring(0.34, 0.02, 2.9, 0.071, -1.09, mail);
    for (let i = 0; i < 4; i++)
      box(
        [2.6, 3.1, 2.2, 1.7][i],
        0.012,
        0.038,
        0.005,
        ink,
        -0.58,
        0.05,
        0.02 + i * 0.29,
        mail,
      );
    for (let i = 0; i < 28; i++)
      box(
        0.015 + (i % 3) * 0.012,
        0.01,
        0.24,
        0.003,
        ink,
        -3.42 + i * 0.087,
        0.05,
        1.61,
        mail,
      );
    // A small plant and a stitched wallet on the entry table.
    add(new T.CylinderGeometry(2, 1.5, 3, 64), mat("#ad6040"), -7, 1.51, -5);
    add(
      new T.CylinderGeometry(1.86, 1.86, 0.05, 64),
      mat("#36281d"),
      -7,
      3,
      -5,
    );
    const leaf = mat("#648049");
    for (let i = 0; i < 18; i++) {
      const a = i * 2.4,
        r = 1.92 - i * 0.08;
      const blade = add(
        new T.SphereGeometry(1, 16, 12),
        i % 2 ? leaf : green,
        -7 + r * Math.sin(a),
        3.63 + i * 0.07,
        -5 + r * Math.cos(a),
      );
      blade.scale.set(0.6, 0.15, 1.55);
      blade.rotation.order = "YXZ";
      blade.rotation.y = a;
      blade.rotation.x = -0.35 - i * 0.04;
    }
    const wallet = new T.Group();
    scene.add(wallet);
    wallet.position.set(-8, 0.42, 4.6);
    wallet.rotation.y = -0.33;
    box(5, 0.82, 3.7, 0.32, mat("#422b23"), 0, 0, 0, wallet);
    for (let i = 0; i < 23; i++)
      for (const z of [-1.49, 1.49])
        box(
          0.11,
          0.015,
          0.03,
          0.005,
          mat("#a47650"),
          -2.1 + i * 0.19,
          0.413,
          z,
          wallet,
        );
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      open = 0,
      zoom = 0,
      show = false,
      close = false;
    const request = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    function render(now: number) {
      frame = 0;
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h) return;
      const dt = Math.min(0.06, (now - last) / 1000);
      last = now;
      function approach(value: number, goal: boolean) {
        const diff = Number(goal) - value;
        if (reduced.matches || Math.abs(diff) <= dt * 1.45) return Number(goal);
        request();
        return value + Math.sign(diff) * dt * 1.45;
      }
      open = approach(open, show);
      zoom = approach(zoom, close);
      const t = open * open * (3 - 2 * open);
      mail.position.set(
        t * 10,
        0.65 - 0.59 * t + 2 * Math.sin(Math.PI * t),
        -t * 2,
      );
      mail.rotation.y = -0.13 + t * 0.41;
      const mobile = matchMedia("(max-width:800px)").matches;
      const distance =
        Math.max(21, ((mobile ? 18 : 34) * h) / w) * (1 - 0.21 * zoom);
      camera.position.set(0, distance, distance * (0.64 - 0.32 * zoom));
      camera.lookAt(0, 0, 0);
      camera.setViewOffset(
        w,
        h,
        mobile ? 0 : w * 0.235,
        mobile ? h * 0.065 : 0,
        w,
        h,
      );
      renderer.render(scene, camera);
    }
    draw.current = (visible, near) => {
      show = visible;
      close = near;
      request();
    };
    const ray = new T.Raycaster();
    function hit(e: PointerEvent | MouseEvent) {
      const b = canvas.getBoundingClientRect();
      ray.setFromCamera(
        new T.Vector2(
          ((e.clientX - b.left) / b.width) * 2 - 1,
          1 - ((e.clientY - b.top) / b.height) * 2,
        ),
        camera,
      );
      return ray.intersectObject(envelope).length > 0;
    }
    canvas.style.cursor = "default";
    canvas.onpointermove = (e) => {
      canvas.style.cursor = move.current && hit(e) ? "pointer" : "default";
    };
    canvas.onclick = (e) => {
      if (move.current && hit(e)) move.current();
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
      map.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);
  useEffect(() => draw.current(revealed, inspect), [revealed, inspect]);
  return (
    <div
      ref={host}
      className="cafe-view"
      role="img"
      aria-label={
        revealed
          ? "A brass house key with a red tag lies in the green tray beside the moved envelope."
          : "A large envelope covers the middle of a green tray beside a wallet and plant."
      }
    />
  );
}
