"use client";
import { useEffect, useRef, useState } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { watchSceneTheme } from "../../lib/scene-theme";
import { grain } from "../wood-grain";
import { items, places } from "./memory";

export default function Suitcase({
  layout,
  visible,
  onReady,
}: {
  layout: number[];
  visible: boolean;
  onReady: (ready: boolean) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const el = host.current!;
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({ antialias: true });
    } catch {
      queueMicrotask(() => {
        setFallback(true);
        onReady(true);
      });
      return;
    }
    el.appendChild(renderer.domElement);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    const scene = new T.Scene(),
      camera = new T.OrthographicCamera(-10, 10, 10, -10, 0.1, 100);
    camera.position.set(0, -2, 30);
    camera.lookAt(0, 0, 0);
    const sun = new T.DirectionalLight("#ffe7c8", 3.1);
    sun.position.set(-9, 11, 16);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, {
      left: -14,
      right: 14,
      top: 14,
      bottom: -14,
    });
    sun.shadow.normalBias = 0.015;
    sun.shadow.radius = 3;
    scene.add(sun, new T.HemisphereLight("#f5f7ff", "#c6b098", 1.65));
    const stop = watchSceneTheme(scene, renderer);
    function mat(color: string, roughness = 0.55) {
      return new T.MeshStandardMaterial({ color, roughness });
    }
    const black = mat("#191c21"),
      silver = mat("#b7b9b7", 0.25),
      teal = mat("#254847"),
      tan = mat("#ad6842"),
      brass = mat("#e9bc70", 0.24),
      white = mat("#fff4d9"),
      red = mat("#842937"),
      blue = mat("#497b97"),
      cloth = mat("#d0bca0"),
      lens = mat("#243751", 0.12);
    const map = grain();
    map.repeat.set(8, 8);
    const wood = new T.MeshStandardMaterial({ map, color: "#ae7d61" });
    const groups = items.map(() => new T.Group());
    const lid = new T.Group();
    scene.add(lid, ...groups);
    let parent: T.Object3D = scene;
    function add(
      geo: T.BufferGeometry,
      m: T.Material,
      x: number,
      y: number,
      z: number,
    ) {
      const obj = new T.Mesh(geo, m);
      obj.position.set(x, y, z);
      obj.castShadow = obj.receiveShadow = true;
      parent.add(obj);
      return obj;
    }
    function box(
      w: number,
      h: number,
      d: number,
      m: T.Material,
      x = 0,
      y = 0,
      z = 0,
      r = 0.07,
    ) {
      return add(new RoundedBoxGeometry(w, h, d, 3, r), m, x, y, z);
    }
    function disc(
      r: number,
      d: number,
      m: T.Material,
      x: number,
      y: number,
      z: number,
    ) {
      const o = add(new T.CylinderGeometry(r, r, d, 56), m, x, y, z);
      o.rotation.x = Math.PI / 2;
      return o;
    }
    function ring(
      r: number,
      t: number,
      m: T.Material,
      x: number,
      y: number,
      z: number,
    ) {
      return add(new T.TorusGeometry(r, t, 12, 64), m, x, y, z);
    }
    add(new T.PlaneGeometry(140, 140), wood, 0, 0, -1.15).castShadow = false;
    box(15.6, 10.7, 1.1, teal, 0, 0, -0.56, 0.48);
    box(15.3, 10.4, 0.35, tan, 0, 0, 0.02, 0.16);
    box(14.86, 9.94, 0.28, cloth, 0, 0, 0.15, 0.14);
    for (const side of [-1, 1]) {
      box(0.42, 1.1, 0.4, black, side * 1.65, 5.72, -0.46);
      box(0.86, 0.4, 0.52, brass, side * 4.6, 5.4, -0.32);
      box(0.55, 0.84, 0.78, black, side * 6, -5.48, -0.6);
      box(0.09, 9.76, 0.07, tan, side * 2.45, 0, 0.3);
    }
    box(3.7, 0.44, 0.42, black, 0, 6.22, -0.46);
    box(14.8, 0.09, 0.07, tan, 0, 0, 0.3);
    parent = lid;
    box(15.6, 10.7, 1.3, teal, 0, 0, 0.75, 0.55);
    for (let i = -5; i <= 5; i++)
      box(0.45, 9, 0.24, teal, i * 1.23, 0, 1.4, 0.12);
    box(2.8, 1.75, 0.13, tan, 3.9, 2.4, 1.6).rotation.z = -0.21;
    box(1.9, 1, 0.06, white, 3.95, 2.4, 1.7).rotation.z = -0.21;
    parent = groups[0];
    box(3.5, 2.22, 0.73, black);
    box(3.5, 0.53, 0.77, silver, 0, 0.86);
    box(1.25, 0.56, 0.64, black, 0, 1.2);
    box(0.55, 0.24, 0.44, silver, 1.08, 1.18);
    disc(1, 0.32, silver, 0, -0.1, 0.48);
    disc(0.91, 0.51, black, 0, -0.1, 0.77);
    disc(0.69, 0.08, lens, 0, -0.1, 1.04);
    ring(0.53, 0.042, black, 0, -0.1, 1.1);
    disc(0.13, 0.04, silver, -0.26, 0.17, 1.12);
    parent = groups[1];
    for (const s of [-1, 1]) {
      ring(0.82, 0.092, black, s * 0.99, 0, 0.12).scale.y = 0.83;
      box(0.13, 2.32, 0.12, black, s * 0.83, 0.02, -0.09).rotation.z = s * 0.94;
    }
    box(0.49, 0.15, 0.14, black, 0, 0.22, 0.1);
    parent = groups[2];
    box(2.61, 3.65, 0.26, white);
    box(2.73, 3.77, 0.16, red, 0, 0, 0.19);
    ring(0.65, 0.04, brass, 0, 0, 0.29);
    ring(0.65, 0.033, brass, 0, 0, 0.29).scale.x = 0.45;
    box(1.25, 0.055, 0.024, brass, 0, 0, 0.29);
    for (let i = 0; i < 8; i++)
      box(0.14, 0.23, 0.026, brass, (i - 3.5) * 0.21, 1.19, 0.29);
    box(0.53, 0.29, 0.025, brass, 0, -1.29, 0.29);
    parent = groups[3];
    box(0.92, 4.06, 0.24, tan);
    disc(1, 0.32, brass, 0, 0, 0.18);
    disc(0.87, 0.06, white, 0, 0, 0.37);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      box(
        0.04,
        0.14,
        0.02,
        black,
        0.74 * Math.sin(a),
        0.74 * Math.cos(a),
        0.42,
      ).rotation.z = -a;
    }
    box(0.07, 0.65, 0.04, black, 0.23, 0.22, 0.45).rotation.z = -0.81;
    box(0.08, 0.52, 0.04, black, -0.17, 0.17, 0.46).rotation.z = 0.8;
    parent = groups[4];
    box(1.65, 3.22, 1.43, blue, 0, -0.28, 0, 0.58);
    box(0.94, 0.56, 0.91, silver, 0, 1.35, 0, 0.17);
    box(1.12, 0.44, 1, black, 0, 1.76, 0, 0.15);
    box(1.69, 0.26, 1.46, white, 0, -0.89);
    parent = groups[5];
    add(new T.TorusGeometry(1.43, 0.22, 16, 60, Math.PI), black, 0, 0.22, 0.1);
    for (const s of [-1, 1]) {
      box(0.26, 1.36, 0.24, silver, s * 1.43, -0.33);
      box(0.94, 1.81, 1, black, s * 1.27, -0.94, 0.18, 0.42);
      box(0.47, 1.64, 1.02, tan, s * 0.96, -0.94, 0.18, 0.23);
    }
    parent = groups[6];
    box(3.5, 2.38, 0.5, tan, 0, 0, 0, 0.23);
    box(1.23, 0.74, 0.16, black, 1.2, 0, 0.29);
    disc(0.17, 0.06, brass, 0.86, 0, 0.41);
    for (let i = 0; i < 15; i++)
      box(0.12, 0.028, 0.02, white, i * 0.2 - 1.4, 0.95, 0.26);
    parent = groups[7];
    box(3.94, 0.42, 0.24, black, 0, 0.62);
    for (let i = 0; i < 20; i++)
      box(0.105, 1.32, 0.16, black, i * 0.196 - 1.86, -0.15);
    function render() {
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      const mobile = matchMedia("(max-width:800px)").matches;
      const width = Math.max(mobile ? 17.3 : 32, (19 * w) / h),
        height = (width * h) / w;
      const x = mobile ? 0 : width * 0.238,
        y = mobile ? -height * 0.055 : 0;
      Object.assign(camera, {
        left: x - width / 2,
        right: x + width / 2,
        top: y + height / 2,
        bottom: y - height / 2,
      });
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    }
    const update = () => {
      lid.visible = el.dataset.open !== "true";
      groups.forEach((g) => (g.visible = false));
      if (!lid.visible)
        el.dataset.order?.split(",").forEach((id, i) => {
          const g = groups[Number(id)];
          g.visible = true;
          g.position.set(((i % 3) - 1) * 4.9, i < 3 ? 2.45 : -2.45, 0.99);
          g.rotation.z = ((i % 3) - 1) * 0.09;
        });
      render();
      onReady(true);
    };
    const resize = new ResizeObserver(render);
    resize.observe(el);
    const observer = new MutationObserver(update);
    observer.observe(el, {
      attributes: true,
      attributeFilter: ["data-open", "data-order"],
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    update();
    return () => {
      resize.disconnect();
      observer.disconnect();
      stop();
      scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      map.dispose();
      sun.shadow.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onReady]);
  const description = visible
    ? layout.map((id, i) => places[i] + ": " + items[id]).join(". ")
    : "Closed suitcase";
  return (
    <div
      className="cafe-view"
      ref={host}
      data-open={visible}
      data-order={layout.join(",")}
      role="img"
      aria-label={description}
    >
      {fallback && visible && (
        <div className="packing-fallback">
          {layout.map((id) => (
            <span key={id}>{items[id]}</span>
          ))}
        </div>
      )}
    </div>
  );
}
