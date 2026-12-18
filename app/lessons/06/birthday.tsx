"use client";

import { useEffect, useRef } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { watchSceneTheme } from "../../lib/scene-theme";

import { grain } from "../wood-grain";

export default function Birthday({ served }: { served: boolean }) {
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
    const ivory = mat("#fff1d3", 0.26),
      gold = mat("#d8a65d", 0.29),
      teal = mat("#305958"),
      berry = mat("#961c28", 0.29),
      chocolate = mat("#51291d", 0.32),
      icing = mat("#341812", 0.23);
    const plate = [
      [0, 0],
      [3.8, 0],
      [4.2, 0.08],
      [5.2, 0.49],
      [5.23, 0.59],
      [5.15, 0.65],
      [4, 0.28],
      [0, 0.28],
    ];
    add(
      new T.LatheGeometry(
        plate.map(([x, y]) => new T.Vector2(x, y)),
        112,
      ),
      ivory,
      0,
      0,
      0,
    );
    add(new T.TorusGeometry(5, 0.034, 10, 112), gold, 0, 0.613, 0).rotation.x =
      Math.PI / 2;
    const gift = new T.Group();
    gift.position.set(-6.3, 0, -5.5);
    gift.rotation.y = 0.28;
    scene.add(gift);
    box(4.4, 2.6, 4, 0.07, teal, 0, 1.3, 0, gift);
    box(4.56, 0.57, 4.16, 0.055, teal, 0, 2.63, 0, gift);
    box(0.46, 2.94, 4.19, 0.01, gold, 0, 1.47, 0, gift);
    box(4.6, 2.95, 0.46, 0.01, gold, 0, 1.475, 0, gift);
    for (const side of [-1, 1]) {
      const bow = add(
        new T.TorusGeometry(0.49, 0.1, 10, 40),
        gold,
        side * 0.61,
        3.17,
        0,
        gift,
      );
      bow.scale.set(1.36, 0.68, 1);
      bow.rotation.z = side * 0.35;
    }
    const cloth = new T.Group();
    scene.add(cloth);
    cloth.position.set(6.9, 0, 1);
    cloth.rotation.y = -0.14;
    box(2.55, 0.18, 7, 0.08, teal, 0, 0.09, 0, cloth);
    box(0.35, 0.16, 4, 0.07, gold, 0, 0.27, 1, cloth);
    box(0.9, 0.15, 0.77, 0.07, gold, 0, 0.27, -1.26, cloth);
    for (let i = 0; i < 4; i++)
      box(0.12, 0.14, 1.23, 0.05, gold, i * 0.25 - 0.375, 0.27, -2.21, cloth);
    for (let i = 0; i < 56; i++) {
      const a = i * 2.4,
        r = 5.4 + ((i * 17) % 43) * 0.11;
      box(
        0.13,
        0.025,
        0.37,
        0.01,
        [gold, berry, ivory][i % 3],
        r * Math.cos(a),
        0.02,
        r * Math.sin(a),
      ).rotation.y = i * 0.93;
    }
    const cake = new T.Group();
    scene.add(cake);
    function layer(radius: number, height: number, y: number, m: T.Material) {
      add(new T.CylinderGeometry(radius, radius, height, 96), m, 0, y, 0, cake);
    }
    layer(3.77, 0.09, 0.33, gold);
    layer(3.61, 2.48, 1.6, chocolate);
    layer(3.62, 0.14, 1.58, icing);
    layer(3.65, 0.19, 2.88, icing);
    for (let i = 0; i < 36; i++) {
      const a = (i * Math.PI) / 18,
        x = Math.cos(a),
        z = Math.sin(a);
      const drip = add(
        new T.SphereGeometry(1, 12, 10),
        icing,
        x * 3.55,
        2.8,
        z * 3.55,
        cake,
      );
      drip.scale.set(0.15, 0.24 + ((i * 7) % 11) * 0.055, 0.15);
      const dot = add(
        new T.SphereGeometry(0.3, 16, 12),
        i % 3 === 0 ? berry : ivory,
        x * 3.06,
        3.1,
        z * 3.06,
        cake,
      );
      dot.scale.y = i % 3 === 0 ? 1.25 : 0.88;
    }
    for (let i = 0; i < 45; i++) {
      const a = i * 2.4,
        r = 0.45 + ((i * 17) % 43) * 0.048;
      box(
        0.16,
        0.085,
        0.4,
        0.025,
        chocolate,
        r * Math.cos(a),
        3.01,
        r * Math.sin(a),
        cake,
      ).rotation.y = a;
    }
    for (const [x, z] of [
      [-1.5, -0.24],
      [0, 0.67],
      [1.5, -0.24],
    ]) {
      add(new T.CylinderGeometry(0.13, 0.13, 2.12, 24), gold, x, 4, z, cake);
      add(new T.CylinderGeometry(0.02, 0.02, 0.28, 8), icing, x, 5.16, z, cake);
      const flame = add(
        new T.SphereGeometry(0.15, 16, 12),
        new T.MeshBasicMaterial({ color: "#fff3ad" }),
        x,
        5.5,
        z,
        cake,
      );
      flame.scale.y = 2.1;
      flame.rotation.z = -0.15;
    }
    const light = new T.PointLight("#ffae55", 10, 9);
    light.position.set(0, 5.65, 0);
    cake.add(light);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      progress = 0,
      last = 0,
      target = 0,
      angle = 0,
      start: number | null = null;
    function request() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function render(now: number) {
      frame = 0;
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h) return;
      const dt = Math.min(0.06, (now - last) / 1000);
      last = now;
      progress = reduced.matches
        ? target
        : Math.min(target, progress + dt * 1.2);
      const t = progress * progress * (3 - 2 * progress);
      cake.visible = t > 0;
      cake.position.set(0, 2 * Math.sin(t * Math.PI), 18 * (1 - t));
      const mobile = matchMedia("(max-width:800px)").matches;
      const distance = Math.max(16, ((mobile ? 16 : 31) * h) / w);
      camera.position.set(
        Math.sin(angle) * distance,
        distance * (0.85 - 0.22 * t),
        Math.cos(angle) * distance,
      );
      camera.lookAt(0, t * 2.3, 0);
      camera.setViewOffset(
        w,
        h,
        mobile ? 0 : w * 0.235,
        mobile ? h * 0.06 : 0,
        w,
        h,
      );
      renderer.render(scene, camera);
      if (progress < target) request();
    }
    draw.current = (visible) => {
      target = Number(visible);
      if (!visible) angle = 0;
      request();
    };
    canvas.onpointerdown = (e) => {
      start = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointermove = (e) => {
      if (start === null) return;
      angle = T.MathUtils.clamp(
        angle + (start - e.clientX) * 0.006,
        -0.85,
        0.85,
      );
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
      map.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);
  useEffect(() => draw.current(served), [served]);
  return (
    <div
      ref={host}
      className="cafe-view"
      role="img"
      aria-label={
        served
          ? "A chocolate birthday cake with three lit candles has arrived."
          : "A wrapped gift and an empty cake plate on the birthday table."
      }
    />
  );
}
