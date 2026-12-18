"use client";

import { useEffect, useRef, useState } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { watchSceneTheme } from "../../lib/scene-theme";

import { grain } from "../wood-grain";

import { paintScreen } from "./screen";
export default function LivingRoom({
  other,
  step,
  paint = paintScreen,
  description: customDescription,
}: {
  other: boolean;
  step: number;
  paint?: typeof paintScreen;
  description?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);
  const draw = useRef<(other: boolean, step: number) => void>(() => {});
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
      camera = new T.PerspectiveCamera(40, 1, 0.1, 140);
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
    const charcoal = mat("#131618"),
      brass = mat("#b38550", 0.3),
      clay = mat("#ad573d", 0.32),
      cream = mat("#ecdabc"),
      green = mat("#34584e");
    box(100, 58, 0.4, 0, mat("#938271"), 0, 12, -1.35);
    box(100, 0.3, 80, 0, wood, 0, -0.17, 4);
    box(100, 0.35, 0.15, 0.03, cream, 0, 0.19, -1.08);
    box(10.27, 5.89, 0.38, 0.11, charcoal, 0, 4, -0.21);
    const panel = document.createElement("canvas");
    panel.width = 1200;
    panel.height = 675;
    const ctx = panel.getContext("2d")!;
    const texture = new T.CanvasTexture(panel);
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = 4;
    const display = add(
      new T.PlaneGeometry(10, 5.625),
      new T.MeshBasicMaterial({ map: texture }),
      0,
      4,
      0,
    );
    display.castShadow = false;
    box(12, 0.82, 2, 0.06, wood, 0, 0.54, 0.04);
    for (let i = -1; i < 2; i++) {
      box(3.93, 0.72, 0.12, 0.04, green, i * 3.96, 0.54, 1.06);
      box(0.62, 0.065, 0.08, 0.03, brass, i * 3.96, 0.65, 1.16);
    }
    for (const side of [-1, 1])
      box(0.22, 0.42, 0.32, 0.03, charcoal, side * 3.8, 1.12, 0);
    // A low table halfway between the sofa and the television.
    box(7, 0.23, 2.45, 0.11, wood, 0, 1.42, 6.5);
    for (const x of [-3, 3])
      for (const z of [5.6, 7.4])
        box(0.14, 1.4, 0.14, 0.04, charcoal, x, 0.7, z);
    const profile = [
      [0, 0],
      [0.34, 0],
      [0.45, 0.16],
      [0.47, 0.56],
      [0.47, 1.68],
      [0.44, 1.88],
      [0.24, 2.1],
      [0.24, 2.34],
      [0.26, 2.4],
      [0.2, 2.4],
      [0.19, 2.1],
    ];
    add(
      new T.LatheGeometry(
        profile.map(([x, y]) => new T.Vector2(x, y)),
        80,
      ),
      clay,
      1.06,
      1.54,
      6.5,
    );
    for (const y of [1.83, 1.9, 3.13])
      add(
        new T.TorusGeometry(0.47, 0.012, 8, 72),
        cream,
        1.06,
        y,
        6.5,
      ).rotation.x = Math.PI / 2;
    const remote = new T.Group();
    remote.position.set(-1.15, 1.63, 6.65);
    remote.rotation.y = 0.32;
    scene.add(remote);
    box(0.47, 0.17, 1.64, 0.075, charcoal, 0, 0, 0, remote);
    for (let i = 0; i < 12; i++)
      box(
        0.075,
        0.027,
        0.075,
        0.012,
        i === 0 ? clay : cream,
        ((i % 3) - 1) * 0.123,
        0.09,
        Math.floor(i / 3) * 0.17 - 0.64,
        remote,
      );
    add(
      new T.CylinderGeometry(0.14, 0.14, 0.03, 32),
      brass,
      0,
      0.09,
      0.34,
      remote,
    );
    add(new T.CylinderGeometry(0.09, 0.09, 5, 24), brass, -6.4, 2.5, 0.3);
    add(
      new T.CylinderGeometry(0.75, 1.1, 1.7, 48),
      new T.MeshBasicMaterial({ color: "#ffe2a9" }),
      -6.4,
      5.4,
      0.3,
    );
    const lamp = new T.PointLight("#ffac54", 24, 8);
    lamp.position.set(-6.4, 5, 0);
    scene.add(lamp);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      position = 0,
      target = 0,
      screen = -1;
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
      position = reduced.matches
        ? target
        : position +
          Math.sign(target - position) *
            Math.min(Math.abs(target - position), dt * 1.32);
      const t = position * position * (3 - 2 * position);
      camera.position.set(-5.7 * t, 4, 14);
      camera.lookAt(0, 4, 0);
      const mobile = matchMedia("(max-width:800px)").matches;
      const span = Math.max(9.2, ((mobile ? 11.7 : 22.5) * h) / w);
      camera.fov = T.MathUtils.radToDeg(2 * Math.atan(span / 28));
      camera.setViewOffset(
        w,
        h,
        mobile ? 0 : w * 0.24,
        mobile ? h * 0.055 : 0,
        w,
        h,
      );
      renderer.render(scene, camera);
      if (position !== target) request();
    }
    draw.current = (side, index) => {
      target = side ? 1 : 0;
      const view = index;
      if (view !== screen) {
        paint(ctx, view);
        texture.needsUpdate = true;
        screen = view;
      }
      request();
    };
    renderer.domElement.style.cursor = "default";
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
      renderer.domElement.remove();
    };
  }, [paint]);
  useEffect(() => draw.current(other, step), [other, step, paint]);
  const description =
    customDescription ??
    (step >= 5
      ? "Friday’s calendar"
      : other
        ? "From your friend’s seat the subtitle reads “Meet me at six.”"
        : "From your seat a vase covers the words after “Meet me at”.");
  return (
    <div ref={host} className="cafe-view" role="img" aria-label={description}>
      {fallback && (
        <span
          style={{
            position: "absolute",
            top: "28%",
            left: "6%",
            width: "40%",
            lineHeight: 1.6,
          }}
        >
          {description}
        </span>
      )}
    </div>
  );
}
