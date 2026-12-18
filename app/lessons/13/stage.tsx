"use client";

import { useEffect, useRef } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { watchSceneTheme } from "../../lib/scene-theme";

import { grain } from "../wood-grain";

export default function Stage({
  performing,
  quiet,
}: {
  performing: boolean;
  quiet: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const draw = useRef<(live: boolean, dim: boolean) => void>(() => {});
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
    const sun = new T.DirectionalLight("#ffe1b6", 1.9);
    sun.position.set(-6, 10, 5);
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
    scene.add(sun, new T.HemisphereLight("#f1f6ff", "#c9a589", 1.1));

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
    const velvet = mat("#641d27"),
      iron = mat("#19161a", 0.35),
      honey = mat("#cf823d"),
      cream = mat("#ffda93"),
      silver = mat("#99918e", 0.27),
      walnut = mat("#47251b");
    const curtain = new T.PlaneGeometry(80, 25, 1200, 1);
    const vertices = curtain.attributes.position;
    for (let i = 0; i < vertices.count; i++) {
      const x = vertices.getX(i);
      vertices.setZ(i, 0.27 * Math.sin(6 * x) + 0.06 * Math.sin(13 * x));
    }
    curtain.computeVertexNormals();
    add(curtain, velvet, 0, 10, -4);
    const bulb = new T.MeshBasicMaterial({ color: "#ffe4a5" });
    for (let i = -13; i <= 13; i++) {
      const x = i * 0.94,
        y = 6.55 + 0.014 * x * x;
      add(new T.SphereGeometry(0.094, 16, 12), bulb, x, y, -3.3);
      box(1, 0.023, 0.02, 0.01, iron, x, y + 0.14, -3.32).rotation.z =
        0.028 * x;
    }
    const spot = new T.SpotLight("#ffc176", 150, 24, 0.51, 0.68);
    spot.position.set(1, 9, 3);
    spot.target.position.set(-0.8, 1, 0);
    scene.add(spot, spot.target);
    const stop = watchSceneTheme(scene, renderer);
    function pole(
      r: number,
      h: number,
      m: T.Material,
      x: number,
      y: number,
      z: number,
      parent: T.Object3D = scene,
    ) {
      return add(new T.CylinderGeometry(r, r, h, 36), m, x, y, z, parent);
    }
    // Bentwood stool and microphone.
    pole(0.95, 0.23, walnut, 0.4, 2.55, -0.85);
    pole(0.9, 0.13, iron, 0.4, 2.72, -0.85);
    for (const x of [-0.5, 0.5])
      for (const z of [-0.5, 0.5])
        pole(0.08, 2.55, walnut, 0.4 + x, 1.23, -0.85 + z);
    add(
      new T.TorusGeometry(0.73, 0.045, 8, 48),
      walnut,
      0.4,
      0.86,
      -0.85,
    ).rotation.x = Math.PI / 2;
    pole(0.51, 0.12, iron, 1.82, 0.07, 0.3);
    pole(0.038, 4.3, iron, 1.82, 2.2, 0.3);
    pole(0.069, 0.42, silver, 1.82, 2.75, 0.3);
    pole(0.035, 1.9, iron, 1.53, 4.48, 0.3).rotation.z = 1.15;
    pole(0.102, 0.62, iron, 0.73, 4.84, 0.3).rotation.z = 1.22;
    add(new T.SphereGeometry(0.165, 24, 18), silver, 0.39, 4.96, 0.3);
    const wire = new T.CatmullRomCurve3([
      new T.Vector3(1, 4.73, 0.3),
      new T.Vector3(1.85, 4.1, 0.3),
      new T.Vector3(1.9, 0.25, 0.3),
      new T.Vector3(2.8, 0.04, 1),
      new T.Vector3(4, 0.04, 2),
    ]);
    add(new T.TubeGeometry(wire, 80, 0.024, 8, false), iron, 0, 0, 0);
    const guitar = new T.Group();
    scene.add(guitar);
    guitar.position.set(-1.95, 0.11, 0);
    guitar.rotation.z = -0.13;
    guitar.rotation.y = 0.12;
    const shape = new T.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(-1.2, 0, -1.26, 0.93, -0.86, 1.41);
    shape.bezierCurveTo(-0.37, 1.97, -1.55, 2.74, 0, 2.87);
    shape.bezierCurveTo(1.55, 2.74, 0.37, 1.97, 0.86, 1.41);
    shape.bezierCurveTo(1.26, 0.93, 1.2, 0, 0, 0);
    add(
      new T.ExtrudeGeometry(shape, {
        depth: 0.49,
        bevelThickness: 0.04,
        bevelSize: 0.04,
        bevelSegments: 3,
      }),
      walnut,
      0,
      0,
      -0.25,
      guitar,
    );
    add(new T.ShapeGeometry(shape), honey, 0, 0, 0.285, guitar);
    add(new T.CircleGeometry(0.31, 56), iron, 0, 1.83, 0.292, guitar);
    add(new T.TorusGeometry(0.36, 0.022, 8, 56), cream, 0, 1.83, 0.299, guitar);
    box(0.94, 0.22, 0.06, 0.025, walnut, 0, 0.76, 0.31, guitar);
    box(0.34, 2.95, 0.17, 0.036, walnut, 0, 3.81, 0.25, guitar);
    box(0.46, 0.84, 0.18, 0.06, walnut, 0, 5.62, 0.24, guitar);
    for (let i = 0; i < 16; i++)
      box(
        0.34,
        0.017,
        0.02,
        0.004,
        silver,
        0,
        2.45 + i * 0.126 + i * i * 0.003,
        0.34,
        guitar,
      );
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 0.048;
      box(0.009, 4.96, 0.012, 0.002, cream, x, 3.28, 0.356, guitar);
      box(
        0.15,
        0.09,
        0.09,
        0.03,
        silver,
        i % 2 ? 0.27 : -0.27,
        5.39 + Math.floor(i / 2) * 0.22,
        0.26,
        guitar,
      );
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      pan = 0,
      target = 0,
      offset = 0,
      drag: number | null = null;
    function request() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function render(now: number) {
      frame = 0;
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      pan = reduced.matches
        ? target
        : pan +
          Math.sign(target - pan) * Math.min(Math.abs(target - pan), dt * 0.65);
      const mobile = matchMedia("(max-width:800px)").matches;
      const distance = Math.max(
        mobile ? 13 : 11.5,
        ((mobile ? 10 : 19) * h) / w,
      );
      const angle = offset + 0.18 * pan;
      camera.position.set(
        distance * Math.sin(angle),
        3.9 - 0.45 * pan,
        distance * Math.cos(angle),
      );
      camera.lookAt(0.28 * pan, 3, 0);
      camera.setViewOffset(
        w,
        h,
        mobile ? 0 : w * 0.24,
        mobile ? h * 0.06 : 0,
        w,
        h,
      );
      renderer.render(scene, camera);
      if (pan !== target) request();
    }
    draw.current = (live, dim) => {
      target = live ? 1 : dim ? -1 : 0;
      request();
    };
    canvas.onpointerdown = (e) => {
      drag = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointermove = (e) => {
      if (drag === null) return;
      offset = T.MathUtils.clamp(
        offset + (drag - e.clientX) * 0.005,
        -0.44,
        0.44,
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
  useEffect(() => draw.current(performing, quiet), [performing, quiet]);
  return (
    <div
      ref={host}
      className="cafe-view"
      role="img"
      aria-label="An acoustic guitar, microphone and stool in front of a velvet curtain at open mic night."
    />
  );
}
