"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./landing.module.css";

function createBokehTexture(softness: "sharp" | "soft"): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const center = size / 2;
    const gradient = ctx.createRadialGradient(center, center, 0, center, center, center);
    if (softness === "sharp") {
      gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
      gradient.addColorStop(0.22, "rgba(233, 213, 255, 0.95)");
      gradient.addColorStop(0.5, "rgba(168, 85, 247, 0.42)");
      gradient.addColorStop(1, "rgba(124, 58, 237, 0)");
    } else {
      gradient.addColorStop(0, "rgba(243, 232, 255, 0.72)");
      gradient.addColorStop(0.32, "rgba(192, 132, 252, 0.42)");
      gradient.addColorStop(0.65, "rgba(147, 51, 234, 0.14)");
      gradient.addColorStop(1, "rgba(124, 58, 237, 0)");
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createLightShaftTexture(): THREE.CanvasTexture {
  const width = 256;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const hGrad = ctx.createLinearGradient(0, 0, width, 0);
    hGrad.addColorStop(0, "rgba(168, 85, 247, 0)");
    hGrad.addColorStop(0.35, "rgba(192, 132, 252, 0.12)");
    hGrad.addColorStop(0.5, "rgba(233, 213, 255, 0.24)");
    hGrad.addColorStop(0.65, "rgba(192, 132, 252, 0.12)");
    hGrad.addColorStop(1, "rgba(168, 85, 247, 0)");

    ctx.fillStyle = hGrad;
    ctx.fillRect(0, 0, width, height);

    // Fade top-to-bottom
    ctx.globalCompositeOperation = "destination-in";
    const vGrad = ctx.createLinearGradient(0, 0, 0, height);
    vGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
    vGrad.addColorStop(0.45, "rgba(255, 255, 255, 0.5)");
    vGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, width, height);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function WaveNetworkCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05020a, 0.032);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 760;

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 120);
    const baseCamPos = new THREE.Vector3(0, 1.35, 16);
    camera.position.copy(baseCamPos);
    camera.lookAt(0, -0.35, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);

    const sharpTex = createBokehTexture("sharp");
    const softTex = createBokehTexture("soft");
    const shaftTex = createLightShaftTexture();

    // ─── Layer 1: Perspective Animus dot-matrix floor grid ────────────────────
    const gridCols = 68;
    const gridRows = 38;
    const gridCount = gridCols * gridRows;
    const gridPositions = new Float32Array(gridCount * 3);
    const gridColors = new Float32Array(gridCount * 3);
    const gridBaseXZ = new Float32Array(gridCount * 2);

    const cDeep = new THREE.Color(0x581c87);
    const cMid = new THREE.Color(0x9333ea);
    const cBright = new THREE.Color(0xc084fc);

    let gIdx = 0;
    for (let r = 0; r < gridRows; r++) {
      const zNorm = r / (gridRows - 1); // 0 = far horizon, 1 = near camera
      const z = -22 + zNorm * 34;
      for (let c = 0; c < gridCols; c++) {
        const xNorm = c / (gridCols - 1) - 0.5;
        const x = xNorm * 46;
        gridBaseXZ[gIdx * 2] = x;
        gridBaseXZ[gIdx * 2 + 1] = z;

        gridPositions[gIdx * 3] = x;
        gridPositions[gIdx * 3 + 1] = -3.8;
        gridPositions[gIdx * 3 + 2] = z;

        const mixColor = cDeep.clone().lerp(cMid, Math.sin(zNorm * Math.PI));
        if (Math.abs(xNorm) < 0.25 && zNorm > 0.35) {
          mixColor.lerp(cBright, 0.35);
        }
        gridColors[gIdx * 3] = mixColor.r;
        gridColors[gIdx * 3 + 1] = mixColor.g;
        gridColors[gIdx * 3 + 2] = mixColor.b;
        gIdx++;
      }
    }

    const gridGeo = new THREE.BufferGeometry();
    gridGeo.setAttribute("position", new THREE.BufferAttribute(gridPositions, 3));
    gridGeo.setAttribute("color", new THREE.BufferAttribute(gridColors, 3));

    const gridMat = new THREE.PointsMaterial({
      size: 0.14,
      map: sharpTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const gridPoints = new THREE.Points(gridGeo, gridMat);
    scene.add(gridPoints);

    // ─── Layer 2: Dense glowing horizon band (Animus energy crest) ────────────
    const HORIZON_COUNT = 1200;
    const horizonPositions = new Float32Array(HORIZON_COUNT * 3);
    const horizonColors = new Float32Array(HORIZON_COUNT * 3);
    const horizonSeeds: Array<{ x: number; yOff: number; z: number; phase: number; speed: number }> = [];

    const cWhiteViolet = new THREE.Color(0xf3e8ff);
    const cLavender = new THREE.Color(0xc084fc);
    const cPurple = new THREE.Color(0x7c3aed);

    for (let i = 0; i < HORIZON_COUNT; i++) {
      const u = Math.random();
      const x = (u - 0.5) * 48;
      // Concentrate tightly near the horizon line with a soft vertical bell distribution
      const spread = (Math.random() - 0.5) * (Math.random() - 0.5) * 4.4;
      const z = -9.5 + (Math.random() - 0.5) * 6.5;

      horizonSeeds.push({
        x,
        yOff: spread,
        z,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.9,
      });

      horizonPositions[i * 3] = x;
      horizonPositions[i * 3 + 1] = -0.75 + spread;
      horizonPositions[i * 3 + 2] = z;

      // Brighter toward the center and right side (matching the atmospheric flare)
      const flare = Math.max(0, Math.min(1, 0.35 + (x + 8) / 34 - Math.abs(spread) * 0.35));
      const color = cPurple.clone().lerp(cLavender, flare).lerp(cWhiteViolet, Math.pow(flare, 2.2));
      horizonColors[i * 3] = color.r;
      horizonColors[i * 3 + 1] = color.g;
      horizonColors[i * 3 + 2] = color.b;
    }

    const horizonGeo = new THREE.BufferGeometry();
    horizonGeo.setAttribute("position", new THREE.BufferAttribute(horizonPositions, 3));
    horizonGeo.setAttribute("color", new THREE.BufferAttribute(horizonColors, 3));

    const horizonMat = new THREE.PointsMaterial({
      size: 0.34,
      map: sharpTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const horizonPoints = new THREE.Points(horizonGeo, horizonMat);
    scene.add(horizonPoints);

    // ─── Layer 3: Soft depth-of-field bokeh particles drifting through space ──
    const BOKEH_COUNT = 240;
    const bokehPositions = new Float32Array(BOKEH_COUNT * 3);
    const bokehColors = new Float32Array(BOKEH_COUNT * 3);
    const bokehSeeds: Array<{
      x: number;
      y: number;
      z: number;
      vy: number;
      vx: number;
      phase: number;
    }> = [];

    for (let i = 0; i < BOKEH_COUNT; i++) {
      const x = (Math.random() - 0.5) * 42;
      const y = -4.5 + Math.random() * 10.5;
      const z = -10 + Math.random() * 22;

      bokehSeeds.push({
        x,
        y,
        z,
        vy: 0.08 + Math.random() * 0.22,
        vx: (Math.random() - 0.5) * 0.12,
        phase: Math.random() * Math.PI * 2,
      });

      bokehPositions[i * 3] = x;
      bokehPositions[i * 3 + 1] = y;
      bokehPositions[i * 3 + 2] = z;

      const isBright = Math.random() > 0.6;
      const col = isBright ? cWhiteViolet : cLavender;
      bokehColors[i * 3] = col.r;
      bokehColors[i * 3 + 1] = col.g;
      bokehColors[i * 3 + 2] = col.b;
    }

    const bokehGeo = new THREE.BufferGeometry();
    bokehGeo.setAttribute("position", new THREE.BufferAttribute(bokehPositions, 3));
    bokehGeo.setAttribute("color", new THREE.BufferAttribute(bokehColors, 3));

    const bokehMat = new THREE.PointsMaterial({
      size: 0.85,
      map: softTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const bokehPoints = new THREE.Points(bokehGeo, bokehMat);
    scene.add(bokehPoints);

    // ─── Layer 4: Diagonal volumetric light shafts from upper-right ───────────
    const shaftGroup = new THREE.Group();
    const shaftMeshes: THREE.Mesh[] = [];
    const shaftSpecs = [
      { x: 9.5, y: 4.5, z: -11, w: 9, h: 26, rotZ: 0.48, opacity: 0.36 },
      { x: 13.5, y: 5.5, z: -13, w: 12, h: 30, rotZ: 0.36, opacity: 0.3 },
      { x: 5.5, y: 5.2, z: -15, w: 7, h: 24, rotZ: 0.6, opacity: 0.24 },
      { x: 11.2, y: 6.2, z: -9, w: 6, h: 22, rotZ: 0.28, opacity: 0.26 },
    ];

    const shaftGeo = new THREE.PlaneGeometry(1, 1);
    const shaftMats: THREE.MeshBasicMaterial[] = [];

    for (const s of shaftSpecs) {
      const mat = new THREE.MeshBasicMaterial({
        map: shaftTex,
        color: 0xc084fc,
        transparent: true,
        opacity: s.opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(shaftGeo, mat);
      mesh.position.set(s.x, s.y, s.z);
      mesh.scale.set(s.w, s.h, 1);
      mesh.rotation.z = s.rotZ;
      shaftGroup.add(mesh);
      shaftMeshes.push(mesh);
      shaftMats.push(mat);
    }
    scene.add(shaftGroup);

    // ─── Mouse Parallax ───────────────────────────────────────────────────────
    const mouseTarget = { x: 0, y: 0 };
    const mouseCurrent = { x: 0, y: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      mouseTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseTarget.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // ─── Frame Update ─────────────────────────────────────────────────────────
    const updateScene = (elapsed: number) => {
      // Undulate floor dot grid
      const gAttr = gridGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < gridCount; i++) {
        const x = gridBaseXZ[i * 2];
        const z = gridBaseXZ[i * 2 + 1];
        const wave =
          Math.sin(x * 0.16 + elapsed * 0.65) * 0.22 +
          Math.cos(z * 0.22 - elapsed * 0.85) * 0.25;
        gAttr.setY(i, -3.75 + wave);
      }
      gAttr.needsUpdate = true;

      // Gently breathe & ripple horizon particle crest
      const hAttr = horizonGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < HORIZON_COUNT; i++) {
        const seed = horizonSeeds[i];
        const wave =
          Math.sin(seed.x * 0.18 + elapsed * 0.7) * 0.35 +
          Math.cos(seed.x * 0.08 - elapsed * 0.45) * 0.22;
        const bob = Math.sin(elapsed * seed.speed + seed.phase) * 0.12;
        hAttr.setY(i, -0.75 + seed.yOff + wave + bob);
      }
      hAttr.needsUpdate = true;

      // Drift bokeh dust upward slowly
      const bAttr = bokehGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < BOKEH_COUNT; i++) {
        const seed = bokehSeeds[i];
        seed.y += seed.vy * 0.016;
        seed.x += Math.sin(elapsed * 0.35 + seed.phase) * seed.vx * 0.03;
        if (seed.y > 6.2) {
          seed.y = -4.5;
        }
        bAttr.setXYZ(i, seed.x, seed.y, seed.z);
      }
      bAttr.needsUpdate = true;

      // Subtle breathing shimmer on volumetric shafts
      for (let i = 0; i < shaftMeshes.length; i++) {
        const base = shaftSpecs[i];
        shaftMats[i].opacity =
          base.opacity * (0.85 + 0.15 * Math.sin(elapsed * 0.55 + i * 1.4));
        shaftMeshes[i].rotation.z =
          base.rotZ + Math.sin(elapsed * 0.25 + i) * 0.025;
      }
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 760;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener("resize", handleResize);

    // Initial frame
    updateScene(0.5);
    renderer.render(scene, camera);

    let rafId = 0;
    if (!prefersReducedMotion) {
      const startTime = performance.now();
      const animate = (now: number) => {
        rafId = requestAnimationFrame(animate);
        const elapsed = (now - startTime) * 0.001 + 0.5;

        mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.035;
        mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.035;

        camera.position.x = baseCamPos.x + mouseCurrent.x * 1.35;
        camera.position.y = baseCamPos.y - mouseCurrent.y * 0.55;
        camera.lookAt(0, -0.35, 0);

        updateScene(elapsed);
        renderer.render(scene, camera);
      };
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);

      gridGeo.dispose();
      gridMat.dispose();
      horizonGeo.dispose();
      horizonMat.dispose();
      bokehGeo.dispose();
      bokehMat.dispose();
      shaftGeo.dispose();
      shaftMats.forEach((m) => m.dispose());
      sharpTex.dispose();
      softTex.dispose();
      shaftTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className={styles.waveContainer} aria-hidden="true">
      <div className={styles.waveCanvasWrap}>
        <canvas ref={canvasRef} className={styles.waveCanvas} />
      </div>
    </div>
  );
}
