"use client";

import { useEffect, useRef } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { watchSceneTheme } from "../../lib/scene-theme";

import { grain } from "../wood-grain";

export default function Kitchen({ cleared }: { cleared: boolean }) {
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
    const stone = mat("#d4c9b4"),
      steel = mat("#838d8c", 0.27),
      silver = mat("#c1cac6", 0.2),
      dark = mat("#253836"),
      teal = mat("#426962"),
      ivory = mat("#fff2d5", 0.23),
      red = mat("#cf3a1d", 0.3),
      leaf = mat("#578444");
    const pipe = (
      points: number[][],
      radius: number,
      m: T.Material,
      parent: T.Object3D = scene,
    ) =>
      add(
        new T.TubeGeometry(
          new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p))),
          32,
          radius,
          10,
          false,
        ),
        m,
        0,
        0,
        0,
        parent,
      );
    function cylinder(
      radius: number,
      height: number,
      m: T.Material,
      x: number,
      y: number,
      z: number,
      parent: T.Object3D = scene,
    ) {
      return add(
        new T.CylinderGeometry(radius, radius, height, 48),
        m,
        x,
        y,
        z,
        parent,
      );
    }
    // Inset sink and tap between two equal work surfaces.
    for (const side of [-1, 1]) {
      box(30, 0.56, 10, 0.06, stone, side * 17.7, -0.28, 0);
      box(30, 8, 0.4, 0.05, teal, side * 15, -4.25, 4.72);
      for (let i = 0; i < 5; i++) {
        const x = side * (2.6 + i * 5.2);
        box(5.06, 6, 0.18, 0.06, teal, x, -3.65, 5);
        box(1.7, 0.11, 0.18, 0.04, metalGold(), x, -1.18, 5.18);
      }
    }
    function metalGold() {
      return mat("#d7ad6d", 0.3);
    }
    for (const z of [-4, 4]) box(5.4, 0.56, 2, 0.03, stone, 0, -0.28, z);
    box(5.85, 0.12, 6.5, 0.06, silver, 0, 0.03, 0);
    box(5.4, 0.14, 6, 0.06, steel, 0, 0.05, 0);
    box(4.95, 0.15, 5.52, 0.06, mat("#566462"), 0, 0.06, 0);
    cylinder(0.51, 0.05, silver, 0, 0.15, -0.67);
    cylinder(0.4, 0.05, dark, 0, 0.18, -0.67);
    for (let i = -2; i <= 2; i++)
      box(0.05, 0.04, 0.68, 0.015, steel, i * 0.14, 0.21, -0.67);
    cylinder(0.35, 0.4, steel, 0, 0.2, -3.75);
    pipe(
      [
        [0, 0, -3.75],
        [0, 3.5, -3.75],
        [0, 4, -2.7],
        [0, 3.6, -1.6],
        [0, 2.98, -1.6],
      ],
      0.18,
      silver,
    );
    cylinder(0.24, 0.48, steel, 0, 2.95, -1.6);
    box(70, 35, 0.2, 0, mat("#aaa397"), 0, 10, -5.14);
    const tile = mat("#cdd6c9", 0.22);
    for (let row = 0; row < 6; row++)
      for (let i = -6; i <= 6; i++)
        box(
          3.94,
          1.94,
          0.13,
          0.06,
          tile,
          4 * i + (row % 2) * 2,
          row * 2 + 1,
          -4.99,
        );
    box(70, 0.22, 0.42, 0.05, wood, 0, 8, -4.75);
    cylinder(0.47, 1.65, teal, -1.63, 0.84, -3.92);
    cylinder(0.19, 0.5, dark, -1.63, 1.86, -3.92);
    box(0.84, 0.11, 0.14, 0.04, dark, -1.44, 2.14, -3.92);
    const rack = new T.Group();
    scene.add(rack);
    box(5.25, 0.22, 5.9, 0.1, dark, 0, 0.14, 0, rack);
    for (const side of [-1, 1]) {
      box(0.09, 1.05, 5.8, 0.04, steel, side * 2.55, 0.68, 0, rack);
      for (const h of [0.42, 0.86, 1.22])
        box(5.1, 0.065, 0.065, 0.03, silver, 0, h, 2.83 * side, rack);
    }
    const profile = [
      [0, 0],
      [1.12, 0],
      [1.83, 0.26],
      [1.86, 0.32],
      [1.81, 0.37],
      [1.1, 0.13],
      [0, 0.13],
    ];
    for (let i = 0; i < 5; i++) {
      const x = i * 0.82 - 1.75;
      const plate = add(
        new T.LatheGeometry(
          profile.map(([x, y]) => new T.Vector2(x, y)),
          64,
        ),
        i === 3 ? teal : ivory,
        x,
        2.11,
        -0.57,
        rack,
      );
      plate.rotation.z = -1.42;
      pipe(
        [
          [x - 0.18, 0.22, -2.6],
          [x - 0.18, 1.42, -2.3],
          [x - 0.18, 1.42, 0.88],
          [x - 0.18, 0.22, 1.4],
        ],
        0.045,
        silver,
        rack,
      );
    }
    for (const x of [-1.3, 0.85]) {
      cylinder(0.68, 1.45, ivory, x, 1, 1.96, rack);
      add(
        new T.TorusGeometry(0.36, 0.093, 10, 32),
        ivory,
        x + 0.71,
        1,
        1.96,
        rack,
      );
    }
    const board = new T.Group();
    scene.add(board);
    box(5.35, 0.32, 5.84, 0.15, wood, 0, 0.19, 0, board);
    box(1.35, 0.045, 0.24, 0.02, dark, 0, 0.36, -2.48, board);
    for (const [x, z] of [
      [-1.44, -1],
      [0.11, -1.31],
      [-1.16, 0.54],
    ]) {
      const tomato = add(
        new T.SphereGeometry(0.73, 32, 24),
        red,
        x,
        1,
        z,
        board,
      );
      tomato.scale.y = 0.88;
      for (let i = 0; i < 4; i++) {
        const a = i * 1.57;
        const blade = add(
          new T.SphereGeometry(1, 12, 8),
          leaf,
          x + 0.16 * Math.sin(a),
          1.63,
          z + 0.16 * Math.cos(a),
          board,
        );
        blade.scale.set(0.074, 0.032, 0.26);
        blade.rotation.y = a;
      }
    }
    for (let i = 0; i < 3; i++) {
      const x = 0.18 + i * 0.4,
        z = 1.71 - i * 0.52;
      cylinder(0.68, 0.14, red, x, 0.44, z, board);
      cylinder(0.55, 0.015, mat("#f47b48"), x, 0.52, z, board);
      for (let j = 0; j < 7; j++)
        cylinder(
          0.046,
          0.012,
          ivory,
          x + 0.38 * Math.cos(j * 0.9),
          0.54,
          z + 0.38 * Math.sin(j * 0.9),
          board,
        );
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      pos = 0,
      target = 0,
      angle = 0,
      drag: number | null = null;
    function request() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function render(time: number) {
      frame = 0;
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h) return;
      const dt = Math.min(0.06, (time - last) / 1000);
      last = time;
      pos = reduced.matches
        ? target
        : pos +
          Math.sign(target - pos) * Math.min(Math.abs(target - pos), dt * 0.72);
      const ease = (x: number) => x * x * (3 - 2 * x);
      const t = ease(Math.min(1, pos * 1.45)),
        b = ease(Math.max(0, (pos - 0.55) / 0.45));
      rack.position.set(
        6.15 - 12.3 * t,
        1.15 * Math.sin(t * Math.PI),
        1.7 * Math.sin(t * Math.PI),
      );
      board.visible = b > 0;
      board.position.set(6.15 + 10 * (1 - b), 1.5 * Math.sin(b * Math.PI), 0);
      const mobile = matchMedia("(max-width:800px)").matches;
      const distance = Math.max(16, ((mobile ? 16 : 30) * h) / w);
      camera.position.set(
        distance * Math.sin(angle),
        distance * 0.84,
        distance * 0.68 * Math.cos(angle),
      );
      camera.lookAt(0, 0.9, 0);
      camera.setViewOffset(
        w,
        h,
        mobile ? 0 : w * 0.237,
        mobile ? h * 0.05 : 0,
        w,
        h,
      );
      renderer.render(scene, camera);
      if (pos !== target) request();
    }
    draw.current = (v) => {
      target = v ? 1 : 0;
      if (!v) {
        pos = 0;
        angle = 0;
      }
      request();
    };
    canvas.onpointerdown = (e) => {
      drag = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointermove = (e) => {
      if (drag === null) return;
      angle = T.MathUtils.clamp(
        angle + (drag - e.clientX) * 0.003,
        -0.32,
        0.32,
      );
      drag = e.clientX;
      request();
    };
    canvas.onlostpointercapture = () => {
      drag = null;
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
  useEffect(() => draw.current(cleared), [cleared]);
  return (
    <div
      ref={host}
      className="cafe-view"
      role="img"
      aria-label={
        cleared
          ? "The drying rack is left of the sink. Nia has a chopping board and tomatoes on the right."
          : "Clean dishes fill a drying rack on the right of the sink. The counter on the left is empty."
      }
    />
  );
}
