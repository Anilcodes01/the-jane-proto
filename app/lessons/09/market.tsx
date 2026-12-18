"use client";

import { useEffect, useRef } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { watchSceneTheme } from "../../lib/scene-theme";

import { grain } from "../wood-grain";

import { staples, before, now, extra } from "./basket";
export default function Market({
  step,
  matched,
}: {
  step: number;
  matched: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const draw = useRef<(stage: number, match: boolean) => void>(() => {});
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
    const ivory = mat("#fff6e3"),
      leaf = mat("#405930"),
      stem = mat("#553522"),
      blue = mat("#345b65", 0.3);
    for (const [x, z] of [
      [-6, -3],
      [-7.5, -0.35],
      [6.4, 4],
    ]) {
      const apple = add(
        new T.SphereGeometry(1.39, 40, 32),
        mat("#a12e1d", 0.29),
        x,
        1.24,
        z,
      );
      apple.scale.y = 0.91;
      add(
        new T.CylinderGeometry(0.045, 0.09, 0.65, 12),
        stem,
        x,
        2.62,
        z,
      ).rotation.z = 0.24;
      const blade = add(
        new T.SphereGeometry(1, 16, 12),
        leaf,
        x + 0.36,
        2.77,
        z,
      );
      blade.scale.set(0.62, 0.055, 0.28);
      blade.rotation.y = 0.48;
    }
    const bottle = new T.Group();
    scene.add(bottle);
    bottle.position.set(6.9, 1.02, -1.5);
    bottle.rotation.y = -0.28;
    box(2.7, 2, 6.3, 0.8, blue, 0, 0, 0, bottle);
    box(1.3, 1.24, 0.86, 0.17, ivory, 0, 0, -3.46, bottle);
    box(2.2, 0.04, 3, 0.02, ivory, 0, 1, 0, bottle);
    for (let i = 0; i < 5; i++)
      box(
        i === 0 ? 1.54 : 1.1,
        0.02,
        i === 0 ? 0.22 : 0.05,
        0.01,
        blue,
        0,
        1.035,
        -0.76 + i * 0.33,
        bottle,
      );
    const receipts = [0, 1].map((index) => {
      const paper = new T.Group();
      scene.add(paper);
      box(4.5, 0.045, 8.6, 0.021, ivory, 0, 0, 0, paper);
      const c = document.createElement("canvas");
      c.width = 720;
      c.height = 1376;
      const ctx = c.getContext("2d")!;
      const texture = new T.CanvasTexture(c);
      texture.colorSpace = T.SRGBColorSpace;
      texture.anisotropy = 4;
      const face = add(
        new T.PlaneGeometry(4.48, 8.57),
        new T.MeshBasicMaterial({ map: texture }),
        0,
        0.026,
        0,
        paper,
      );
      face.rotation.x = -Math.PI / 2;
      face.castShadow = false;
      function paint(stage: number, match: boolean) {
        const current = index === 1;
        const compare = stage === 3 || stage === 4 || (stage === 2 && match);
        ctx.fillStyle = "#f9f4e7";
        ctx.fillRect(0, 0, 720, 1376);
        function text(
          line: string,
          y: number,
          size: number,
          x = 48,
          align: CanvasTextAlign = "left",
          color = "#242820",
        ) {
          ctx.fillStyle = color;
          ctx.font = "bold " + size + "px Arial";
          ctx.textAlign = align;
          ctx.fillText(line, x, y);
        }
        function rule(y: number) {
          ctx.fillStyle = "#948e80";
          ctx.fillRect(48, y, 624, 3);
        }
        text("LOCAL MARKET", 118, 68, 360, "center");
        text(
          current ? "THIS SATURDAY" : "LAST SATURDAY",
          213,
          48,
          360,
          "center",
        );
        rule(271);
        if (stage >= 5) {
          text("QUEUE LOG", 410, 62);
          const events = ["Joined", "Service", "Paid"],
            times = ["5:12", "5:18", "5:21"];
          events.forEach((e, i) => {
            text(e, 580 + i * 163, 62);
            text(times[i], 580 + i * 163, 62, 670, "right");
          });
          rule(1020);
          text(stage === 5 ? "Saturday" : "6 min in line", 1140, 72);
        } else {
          if (stage === 0) {
            text("PAID", 585, 62, 360, "center");
            text(
              "₹" + (current ? now + extra : before),
              800,
              164,
              360,
              "center",
            );
          } else {
            staples.forEach((item, i) => {
              if (compare) {
                ctx.fillStyle = "#d7e6cf";
                ctx.fillRect(29, 316 + i * 140, 660, 106);
              }
              text(item.name, 389 + i * 140, 46);
              text(
                "₹" + (current ? item.now : item.before),
                389 + i * 140,
                52,
                670,
                "right",
              );
            });
            if (current) {
              text("Shampoo", 822, 52);
              text("₹" + extra, 822, 52, 670, "right");
              if (compare) {
                ctx.fillStyle = "#9d442f";
                ctx.fillRect(39, 801, 642, 7);
              }
            }
            rule(907);
            text(compare ? "Matched" : "Total", 1020, 61);
            text(
              "₹" + (current ? now + (compare ? 0 : extra) : before),
              1020,
              77,
              670,
              "right",
            );
          }
        }
        ctx.fillStyle = "#38362b";
        for (let i = 0; i < 76; i++)
          ctx.fillRect(95 + i * 7, 1200, 1 + ((i * 13) % 5), 83);
        texture.needsUpdate = true;
      }
      return { paper, texture, paint };
    });
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      pos = 0,
      target = 0,
      last = 0;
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
          Math.sign(target - pos) * Math.min(Math.abs(target - pos), dt * 1.6);
      const near = pos * pos * (3 - 2 * pos);
      receipts.forEach(({ paper }, i) => {
        paper.position.set(
          (i ? 1 : -1) * 2.43 - near * 2.43,
          0.06 + i * 0.05,
          (i ? 1 : -1) * 0.12,
        );
        paper.rotation.y = (i ? -1 : 1) * 0.038;
        paper.visible = i === 1 || near < 1;
      });
      const mobile = matchMedia("(max-width:800px)").matches;
      const distance =
        Math.max(mobile ? 20 : 16, ((mobile ? 16 : 31) * h) / w) *
        (1 - 0.15 * near);
      camera.position.set(0, distance, 2.5);
      camera.lookAt(0, 0, 0);
      camera.setViewOffset(
        w,
        h,
        mobile ? 0 : w * 0.235,
        mobile ? h * 0.07 : 0,
        w,
        h,
      );
      renderer.render(scene, camera);
      if (pos !== target) request();
    }
    draw.current = (stage, match) => {
      target = stage >= 5 ? 1 : 0;
      receipts.forEach((r) => r.paint(stage, match));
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
      receipts.forEach((r) => r.texture.dispose());
      map.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  useEffect(() => draw.current(step, matched), [step, matched]);
  return (
    <div
      ref={host}
      className="cafe-view"
      role="img"
      aria-label={
        step >= 5
          ? "Queue log. Joined 5:12, service 5:18, paid 5:21."
          : step === 0
            ? "Last Saturday ₹300. This Saturday ₹450."
            : staples
                .map((s) => s.name + " ₹" + s.before + " to ₹" + s.now)
                .join(". ") + ". This week also includes shampoo for ₹140."
      }
    />
  );
}
