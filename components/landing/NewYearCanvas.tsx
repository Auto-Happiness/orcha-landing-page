"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function createSparkTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const c = size / 2;
    const grad = ctx.createRadialGradient(c, c, 0, c, c, c);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.25, "rgba(255, 245, 210, 0.92)");
    grad.addColorStop(0.55, "rgba(192, 132, 252, 0.38)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createDroneTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const c = size / 2;
    const grad = ctx.createRadialGradient(c, c, 0, c, c, c);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.32, "rgba(255, 255, 255, 0.96)");
    grad.addColorStop(0.5, "rgba(255, 250, 230, 0.35)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

interface SampledPoint {
  pos: THREE.Vector3;
  lineIndex: number;
}

function sampleTextPoints(
  lines: string[],
  scaleX: number,
  scaleY: number,
  yOffset: number,
  step: number,
  maxPoints: number
): SampledPoint[] {
  const canvas = document.createElement("canvas");
  const w = 1280;
  const h = 380;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return [];

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const splitY = h * 0.5;
  if (lines.length === 1) {
    ctx.font = "900 220px 'Roboto', 'Arial Black', sans-serif";
    ctx.fillText(lines[0], w / 2, h / 2);
  } else {
    ctx.font = "800 108px 'Roboto', 'Arial Black', sans-serif";
    ctx.fillText(lines[0], w / 2, h * 0.3);
    ctx.font = "900 175px 'Roboto', 'Arial Black', sans-serif";
    ctx.fillText(lines[1], w / 2, h * 0.72);
  }

  const imageData = ctx.getImageData(0, 0, w, h).data;
  const pts: SampledPoint[] = [];

  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const alpha = imageData[(y * w + x) * 4 + 3];
      if (alpha > 150) {
        const px = (x / w - 0.5) * scaleX;
        const py = -(y / h - 0.5) * scaleY + yOffset;
        pts.push({
          pos: new THREE.Vector3(px, py, 0),
          lineIndex: lines.length === 1 ? 1 : y < splitY ? 0 : 1,
        });
      }
    }
  }

  if (pts.length > maxPoints) {
    const sampled: SampledPoint[] = [];
    const stride = pts.length / maxPoints;
    for (let i = 0; i < maxPoints; i++) {
      sampled.push(pts[Math.floor(i * stride)]);
    }
    return sampled;
  }

  return pts;
}

interface FireworkParticle {
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  baseColor: THREE.Color;
  active: boolean;
}

interface Rocket {
  x: number;
  y: number;
  z: number;
  vy: number;
  targetY: number;
  color: THREE.Color;
  active: boolean;
}

const FESTIVE_PALETTE = [
  new THREE.Color(0xfde047), // Gold
  new THREE.Color(0xc084fc), // Lavender purple
  new THREE.Color(0xf472b6), // Rose pink
  new THREE.Color(0x38bdf8), // Sky cyan
  new THREE.Color(0xf5f3ff), // Warm white-violet
  new THREE.Color(0xa855f7), // Vivid violet
];

export function NewYearCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isNewYearsDay, setIsNewYearsDay] = useState(false);

  useEffect(() => {
    const now = new Date();
    const janFirst = now.getMonth() === 0 && now.getDate() === 1;
    setIsNewYearsDay(janFirst);
  }, []);

  useEffect(() => {
    if (!isNewYearsDay) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const yearStr = String(new Date().getFullYear());

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 160);
    camera.position.set(0, 0.5, 24);
    camera.lookAt(0, 0.5, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);

    const sparkTex = createSparkTexture();
    const droneTex = createDroneTexture();

    // ─── Drone Light Show ────────────────────────────────────────────────────
    const DRONE_COUNT = 1400;
    const formationYear = sampleTextPoints([yearStr], 20, 6.2, 6.0, 6, DRONE_COUNT);
    const formationGreeting = sampleTextPoints(
      ["HAPPY NEW YEAR", yearStr],
      25,
      7.4,
      5.9,
      6,
      DRONE_COUNT
    );

    const fillFormation = (pts: SampledPoint[]): SampledPoint[] => {
      const out: SampledPoint[] = [];
      for (let i = 0; i < DRONE_COUNT; i++) {
        if (pts.length > 0) {
          const p = pts[i % pts.length];
          out.push({ pos: p.pos.clone(), lineIndex: p.lineIndex });
        } else {
          out.push({
            pos: new THREE.Vector3(
              (Math.random() - 0.5) * 24,
              (Math.random() - 0.5) * 10 + 5,
              0
            ),
            lineIndex: 0,
          });
        }
      }
      return out;
    };

    const targetsYear = fillFormation(formationYear);
    const targetsGreeting = fillFormation(formationGreeting);

    const droneColorLine0 = new THREE.Color(0xfef08a); // Crisp warm gold for "HAPPY NEW YEAR"
    const droneColorLine1 = new THREE.Color(0xf5f3ff); // Crisp white-violet for "2027"

    const dronePositions = new Float32Array(DRONE_COUNT * 3);
    const droneColors = new Float32Array(DRONE_COUNT * 3);
    const dronePhases = new Float32Array(DRONE_COUNT);

    for (let i = 0; i < DRONE_COUNT; i++) {
      const t = targetsGreeting[i];
      dronePositions[i * 3] = t.pos.x + (Math.random() - 0.5) * 8;
      dronePositions[i * 3 + 1] = t.pos.y + 3 + Math.random() * 5;
      dronePositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      dronePhases[i] = Math.random() * Math.PI * 2;

      const c = t.lineIndex === 0 ? droneColorLine0 : droneColorLine1;
      droneColors[i * 3] = c.r;
      droneColors[i * 3 + 1] = c.g;
      droneColors[i * 3 + 2] = c.b;
    }

    const droneGeo = new THREE.BufferGeometry();
    droneGeo.setAttribute("position", new THREE.BufferAttribute(dronePositions, 3));
    droneGeo.setAttribute("color", new THREE.BufferAttribute(droneColors, 3));

    const droneMat = new THREE.PointsMaterial({
      size: 0.28,
      map: droneTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.98,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dronePoints = new THREE.Points(droneGeo, droneMat);
    scene.add(dronePoints);

    // ─── Fireworks Spark Pool ────────────────────────────────────────────────
    const MAX_SPARKS = 1800;
    const sparkPositions = new Float32Array(MAX_SPARKS * 3);
    const sparkColors = new Float32Array(MAX_SPARKS * 3);
    const sparkPool: FireworkParticle[] = [];

    for (let i = 0; i < MAX_SPARKS; i++) {
      sparkPositions[i * 3 + 1] = -999;
      sparkPool.push({
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0,
        maxLife: 1,
        baseColor: new THREE.Color(0xffffff),
        active: false,
      });
    }

    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPositions, 3));
    sparkGeo.setAttribute("color", new THREE.BufferAttribute(sparkColors, 3));

    const sparkMat = new THREE.PointsMaterial({
      size: 0.56,
      map: sparkTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
    scene.add(sparkPoints);

    // ─── Rockets Pool ────────────────────────────────────────────────────────
    const MAX_ROCKETS = 6;
    const rocketPositions = new Float32Array(MAX_ROCKETS * 3);
    const rocketColors = new Float32Array(MAX_ROCKETS * 3);
    const rockets: Rocket[] = [];

    for (let i = 0; i < MAX_ROCKETS; i++) {
      rocketPositions[i * 3 + 1] = -999;
      rockets.push({
        x: 0,
        y: -999,
        z: 0,
        vy: 0,
        targetY: 0,
        color: FESTIVE_PALETTE[0],
        active: false,
      });
    }

    const rocketGeo = new THREE.BufferGeometry();
    rocketGeo.setAttribute("position", new THREE.BufferAttribute(rocketPositions, 3));
    rocketGeo.setAttribute("color", new THREE.BufferAttribute(rocketColors, 3));

    const rocketMat = new THREE.PointsMaterial({
      size: 0.72,
      map: sparkTex,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const rocketPoints = new THREE.Points(rocketGeo, rocketMat);
    scene.add(rocketPoints);

    let sparkCursor = 0;
    const spawnBurst = (x: number, y: number, z: number, color: THREE.Color) => {
      const count = 95 + Math.floor(Math.random() * 55);
      const secondary = FESTIVE_PALETTE[Math.floor(Math.random() * FESTIVE_PALETTE.length)];
      const isDoubleRing = Math.random() > 0.5;

      for (let i = 0; i < count; i++) {
        const idx = sparkCursor % MAX_SPARKS;
        sparkCursor++;

        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const speed =
          isDoubleRing && i % 3 === 0
            ? 2.6 + Math.random() * 0.9
            : 4.4 + Math.random() * 3.0;

        const p = sparkPool[idx];
        p.vx = Math.sin(phi) * Math.cos(theta) * speed;
        p.vy = Math.sin(phi) * Math.sin(theta) * speed;
        p.vz = Math.cos(phi) * speed * 0.6;
        p.life = 0;
        p.maxLife = 1.45 + Math.random() * 1.0;
        p.baseColor = i % 3 === 0 ? secondary : color;
        p.active = true;

        sparkPositions[idx * 3] = x;
        sparkPositions[idx * 3 + 1] = y;
        sparkPositions[idx * 3 + 2] = z;
      }
    };

    const launchRocket = () => {
      const slot = rockets.find((r) => !r.active);
      if (!slot) return;
      slot.active = true;
      slot.x = (Math.random() - 0.5) * 26;
      slot.y = -11;
      slot.z = -4 + (Math.random() - 0.5) * 8;
      slot.vy = 11.5 + Math.random() * 4.5;
      slot.targetY = 1.2 + Math.random() * 6.5;
      slot.color = FESTIVE_PALETTE[Math.floor(Math.random() * FESTIVE_PALETTE.length)];
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener("resize", handleResize);

    // Seed initial bursts immediately for instant delight on Jan 1st
    if (prefersReducedMotion) {
      for (let i = 0; i < DRONE_COUNT; i++) {
        dronePositions[i * 3] = targetsGreeting[i].pos.x;
        dronePositions[i * 3 + 1] = targetsGreeting[i].pos.y;
        dronePositions[i * 3 + 2] = targetsGreeting[i].pos.z;
      }
      droneGeo.attributes.position.needsUpdate = true;
      spawnBurst(-8, 4.5, -3, FESTIVE_PALETTE[0]);
      spawnBurst(9, 5.2, -4, FESTIVE_PALETTE[1]);
      sparkGeo.attributes.position.needsUpdate = true;
      sparkGeo.attributes.color.needsUpdate = true;
      renderer.render(scene, camera);
    }

    let rafId = 0;
    let lastTime = performance.now();
    let launchCooldown = 0.25;
    let elapsed = 0;

    if (!prefersReducedMotion) {
      // Immediate opening fireworks
      spawnBurst(-9, 4.8, -3, FESTIVE_PALETTE[0]);
      spawnBurst(9.5, 4.2, -4, FESTIVE_PALETTE[1]);

      const animate = (now: number) => {
        rafId = requestAnimationFrame(animate);
        const dt = Math.min((now - lastTime) * 0.001, 0.05);
        lastTime = now;
        elapsed += dt;

        // Cycle drone formation smoothly between "HAPPY NEW YEAR 2027" and "2027"
        const showGreeting = Math.floor(elapsed / 7.5) % 2 === 0;
        const activeTargets = showGreeting ? targetsGreeting : targetsYear;

        const dPos = droneGeo.attributes.position as THREE.BufferAttribute;
        const dCol = droneGeo.attributes.color as THREE.BufferAttribute;
        for (let i = 0; i < DRONE_COUNT; i++) {
          const target = activeTargets[i];
          const phase = dronePhases[i];
          const cx = dPos.getX(i);
          const cy = dPos.getY(i);
          const cz = dPos.getZ(i);

          const hoverX = Math.sin(elapsed * 0.9 + phase) * 0.03;
          const hoverY = Math.cos(elapsed * 1.1 + phase) * 0.035;

          dPos.setXYZ(
            i,
            cx + (target.pos.x + hoverX - cx) * Math.min(1, dt * 3.0),
            cy + (target.pos.y + hoverY - cy) * Math.min(1, dt * 3.0),
            cz + (target.pos.z - cz) * Math.min(1, dt * 3.0)
          );

          const shimmer = 0.86 + 0.14 * Math.sin(elapsed * 2.6 + phase);
          const base = target.lineIndex === 0 ? droneColorLine0 : droneColorLine1;
          dCol.setXYZ(i, base.r * shimmer, base.g * shimmer, base.b * shimmer);
        }
        dPos.needsUpdate = true;
        dCol.needsUpdate = true;

        // Launch rockets periodically
        launchCooldown -= dt;
        if (launchCooldown <= 0) {
          launchRocket();
          if (Math.random() > 0.55) launchRocket();
          launchCooldown = 0.85 + Math.random() * 1.15;
        }

        // Update rockets
        const rPos = rocketGeo.attributes.position as THREE.BufferAttribute;
        const rCol = rocketGeo.attributes.color as THREE.BufferAttribute;
        for (let i = 0; i < MAX_ROCKETS; i++) {
          const r = rockets[i];
          if (!r.active) {
            rPos.setY(i, -999);
            continue;
          }
          r.y += r.vy * dt;
          r.vy *= 0.985;
          rPos.setXYZ(i, r.x, r.y, r.z);
          rCol.setXYZ(i, r.color.r, r.color.g, r.color.b);

          if (r.y >= r.targetY || r.vy <= 1.2) {
            r.active = false;
            rPos.setY(i, -999);
            spawnBurst(r.x, r.y, r.z, r.color);
          }
        }
        rPos.needsUpdate = true;
        rCol.needsUpdate = true;

        // Update firework burst sparks
        const sPos = sparkGeo.attributes.position as THREE.BufferAttribute;
        const sCol = sparkGeo.attributes.color as THREE.BufferAttribute;
        for (let i = 0; i < MAX_SPARKS; i++) {
          const p = sparkPool[i];
          if (!p.active) continue;

          p.life += dt;
          if (p.life >= p.maxLife) {
            p.active = false;
            sPos.setY(i, -999);
            continue;
          }

          p.vy -= 2.6 * dt; // gravity
          p.vx *= 0.975; // drag
          p.vy *= 0.975;
          p.vz *= 0.975;

          sPos.setXYZ(
            i,
            sPos.getX(i) + p.vx * dt,
            sPos.getY(i) + p.vy * dt,
            sPos.getZ(i) + p.vz * dt
          );

          const fade = Math.max(0, 1 - p.life / p.maxLife);
          const twinkle = 0.78 + 0.22 * Math.sin(elapsed * 22 + i);
          const intensity = fade * fade * twinkle;
          sCol.setXYZ(
            i,
            p.baseColor.r * intensity,
            p.baseColor.g * intensity,
            p.baseColor.b * intensity
          );
        }
        sPos.needsUpdate = true;
        sCol.needsUpdate = true;

        renderer.render(scene, camera);
      };

      rafId = requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      droneGeo.dispose();
      droneMat.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      rocketGeo.dispose();
      rocketMat.dispose();
      sparkTex.dispose();
      droneTex.dispose();
      renderer.dispose();
    };
  }, [isNewYearsDay]);

  if (!isNewYearsDay) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
        }}
      />
    </div>
  );
}
