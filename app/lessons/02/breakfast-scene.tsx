"use client";

import { useEffect, useRef, useState } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { watchSceneTheme } from "../../lib/scene-theme";

import { grain } from "../wood-grain";

export default function Breakfast({ step }: { step: number }) {
  const host = useRef<HTMLDivElement>(null);
  const draw = useRef<(stage: number) => void>(() => {});
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const el = host.current!;
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({ antialias: true });
    } catch {
      queueMicrotask(() => setFallback(true));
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
    const map = grain(),
      floorMap = map.clone();
    floorMap.repeat.set(8, 8);
    const oak = new T.MeshStandardMaterial({
      map,
      bumpMap: map,
      bumpScale: 0.014,
    });
    const walnut = new T.MeshStandardMaterial({
      map: floorMap,
      color: "#906b50",
    });
    const sage = mat("#476054"),
      cream = mat("#fff3da", 0.22),
      linen = mat("#a55032"),
      dark = mat("#37241c"),
      bagColor = mat("#263d59");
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
    function ring(
      radius: number,
      tube: number,
      m: T.Material,
      x: number,
      y: number,
      z: number,
      parent?: T.Object3D,
    ) {
      return add(new T.TorusGeometry(radius, tube, 10, 64), m, x, y, z, parent);
    }
    function ceramic(
      points: number[][],
      x: number,
      y: number,
      z: number,
      parent: T.Object3D,
    ) {
      return add(
        new T.LatheGeometry(
          points.map(([r, h]) => new T.Vector2(r, h)),
          72,
        ),
        cream,
        x,
        y,
        z,
        parent,
      );
    }
    add(new T.PlaneGeometry(90, 90), walnut, 0, 0, 0).rotation.x = -Math.PI / 2;
    for (let z = -18; z <= 18; z += 1.8)
      box(60, 0.008, 0.018, 0, dark, 0, 0.004, z);
    box(9, 0.36, 7.5, 0.15, oak, 0, 3.4, 0);
    const extra = new T.Group();
    scene.add(extra);
    for (const side of [-1, 1]) {
      const x = side * 5.72;
      box(3, 0.36, 3.4, 0.17, sage, x, 2, 0);
      for (const a of [-1, 1])
        for (const b of [-1, 1]) {
          box(0.18, 2, 0.18, 0.07, oak, x + a * 1.24, 1, b * 1.42);
          box(0.29, 3.3, 0.29, 0.07, oak, a * 4, 1.65, b * 3.25);
        }
      box(0.28, 2.45, 3.45, 0.13, oak, x + side * 1.48, 3.18, 0);
      box(3.66, 0.055, 5.55, 0.025, sage, side * 2.39, 3.61, 0);
      ceramic(
        [
          [0, 0],
          [0.78, 0],
          [1.26, 0.16],
          [1.27, 0.2],
          [1.21, 0.22],
          [0.81, 0.08],
          [0, 0.08],
        ],
        side * 2.4,
        3.65,
        0.22,
        scene,
      );
      ring(1.15, 0.015, sage, side * 2.4, 3.85, 0.22).rotation.x = Math.PI / 2;
      for (let i = 0; i < 3; i++)
        box(
          2,
          0.045,
          0.78,
          0.022,
          linen,
          side * 2.43 + i * 0.025,
          3.67 + i * 0.045,
          2.08,
        );
      for (const a of [-1, 1])
        box(0.035, 0.008, 0.76, 0, cream, side * 2.43 + a * 0.8, 3.807, 2.08);
      const cup = side === 1 ? extra : scene;
      ceramic(
        [
          [0, 0],
          [0.4, 0],
          [0.57, 0.88],
          [0.56, 0.93],
          [0.5, 0.93],
          [0.36, 0.11],
          [0, 0.11],
        ],
        side * 2.45,
        3.64,
        -1.88,
        cup,
      );
      ring(0.255, 0.069, cream, side * 3.1, 4.15, -1.88, cup);
    }
    const bag = new T.Group();
    scene.add(bag);
    bag.position.set(-5.68, 2.2, 0.12);
    bag.rotation.y = -0.14;
    box(2.13, 1.02, 2.65, 0.42, bagColor, 0, 0.51, 0, bag);
    box(1.85, 0.44, 1.2, 0.21, bagColor, 0, 1.04, 0.47, bag);
    const strap = ring(0.42, 0.083, bagColor, 0, 0.56, -1.3, bag);
    strap.rotation.x = Math.PI / 2;
    box(1.65, 0.05, 0.055, 0.02, dark, 0, 1.26, 0.22, bag);
    box(0.24, 0.06, 0.12, 0.02, mat("#c7975a"), 0.54, 1.28, 0.22, bag);
    box(0.55, 0.04, 0.31, 0.02, linen, 0, 1.03, -0.58, bag);
    // A small stoneware planter between the settings.
    add(new T.CylinderGeometry(0.51, 0.38, 0.78, 40), linen, 0, 3.98, -2.66);
    add(new T.CylinderGeometry(0.47, 0.47, 0.04, 40), dark, 0, 4.38, -2.66);
    for (let i = 0; i < 16; i++) {
      const a = i * 2.4,
        r = 0.42 - i * 0.019;
      const leaf = add(
        new T.SphereGeometry(1, 14, 10),
        i % 2 ? sage : mat("#789458"),
        r * Math.sin(a),
        4.54 + i * 0.022,
        -2.66 + r * Math.cos(a),
      );
      leaf.scale.set(0.16, 0.08, 0.5);
      leaf.rotation.order = "YXZ";
      leaf.rotation.y = a;
      leaf.rotation.x = -0.35 - i * 0.06;
    }
    let frame = 0,
      stage = 0,
      angle = 0,
      drag: number | null = null,
      progress = 0,
      served = 0,
      focus = 0,
      last = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function request() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function render(now: number) {
      frame = 0;
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h || stage === 4) return;
      const speed = reduced.matches
        ? 1
        : Math.min(0.1, (now - last) / 1000) * 1.65;
      last = now;
      function approach(value: number, target: number) {
        if (Math.abs(target - value) <= speed) return target;
        request();
        return value + Math.sign(target - value) * speed;
      }
      progress = approach(progress, stage >= 2 ? 1 : 0);
      served = approach(served, stage >= 3 ? 1 : 0);
      focus = approach(focus, stage === 2 ? 1 : 0);
      const smooth = (v: number) => v * v * (3 - 2 * v);
      bag.visible = progress < 1;
      bag.position.x = -5.68 - 15 * smooth(progress);
      bag.position.y = 2.2 + 3 * Math.sin(progress * Math.PI);
      extra.visible = served > 0;
      extra.position.y = 3 * (1 - smooth(served));
      extra.scale.setScalar(0.01 + 0.99 * smooth(served));
      extra.position.x = 2.45 * (1 - extra.scale.x);
      extra.position.z = -1.88 * (1 - extra.scale.z);
      extra.position.y += 3.64 * (1 - extra.scale.y);
      const mobile = matchMedia("(max-width:800px)").matches;
      const distance =
        Math.max(mobile ? 17 : 13, ((mobile ? 17 : 31) * h) / w) *
        (1 - 0.19 * smooth(focus));
      camera.position.set(angle, 3 + distance, distance * 0.41);
      camera.lookAt(0, 3, 0);
      camera.setViewOffset(
        w,
        h,
        mobile ? 0 : w * 0.237,
        mobile ? 0.075 * h : 0,
        w,
        h,
      );
      renderer.render(scene, camera);
    }
    draw.current = (value) => {
      stage = value;
      if (!value) {
        progress = served = focus = angle = 0;
      }
      request();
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
    canvas.onpointerdown = (e) => {
      drag = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointermove = (e) => {
      if (drag === null) return;
      angle = T.MathUtils.clamp(angle + (drag - e.clientX) * 0.04, -5, 5);
      drag = e.clientX;
      request();
    };
    canvas.onlostpointercapture = () => {
      drag = null;
    };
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
      floorMap.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);
  useEffect(() => draw.current(step), [step]);
  const description =
    step === 4
      ? "The table is hidden."
      : `Two chairs. ${step < 2 ? "A backpack rests on the left chair." : "Both seats are empty."} Each place has a plate and a folded napkin. ${step < 3 ? "A cup is beside the left plate." : "Each plate has a cup."}`;
  return (
    <div
      ref={host}
      className="cafe-view"
      role="img"
      aria-label={description}
      style={{ visibility: step === 4 ? "hidden" : "visible" }}
    >
      {fallback && (
        <div
          style={{
            position: "absolute",
            top: "30%",
            left: "6%",
            width: "min(80%, 32ch, 43vw)",
            lineHeight: 1.6,
          }}
        >
          {description}
        </div>
      )}
    </div>
  );
}
