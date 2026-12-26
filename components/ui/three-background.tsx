"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function createGlyphTexture(char: "0" | "1", color: string): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    ctx.font = "700 44px 'JetBrains Mono', 'Fira Code', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = color;
    ctx.shadowBlur = 14;
    ctx.fillStyle = color;
    ctx.fillText(char, size / 2, size / 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

interface BitStreamItem {
  x: number;
  y: number;
  z: number;
  speed: number;
  isHead: boolean;
  sprite: THREE.Sprite;
  flipCooldown: number;
}

export function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020617, 0.0022);

    const camera = new THREE.PerspectiveCamera(60, width / height, 1, 1200);
    camera.position.z = 360;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Pre-generate crisp glowing textures for 0 and 1 in head (bright) and trail (teal) tones
    const tex0Trail = createGlyphTexture("0", "#14b8a6");
    const tex1Trail = createGlyphTexture("1", "#14b8a6");
    const tex0Head = createGlyphTexture("0", "#99f6e4");
    const tex1Head = createGlyphTexture("1", "#99f6e4");

    const trailMats = [
      new THREE.SpriteMaterial({
        map: tex0Trail,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
      new THREE.SpriteMaterial({
        map: tex1Trail,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    ];

    const headMats = [
      new THREE.SpriteMaterial({
        map: tex0Head,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
      new THREE.SpriteMaterial({
        map: tex1Head,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    ];

    // Build 3D vertical streams of 1s and 0s across the viewport
    const columns = 46;
    const itemsPerColumn = 9;
    const spreadX = 900;
    const spreadY = 560;
    const minZ = -260;
    const maxZ = 180;
    const verticalSpacing = 26;

    const bits: BitStreamItem[] = [];

    for (let c = 0; c < columns; c++) {
      const colX = (c / (columns - 1) - 0.5) * spreadX + (Math.random() - 0.5) * 18;
      const colZ = minZ + Math.random() * (maxZ - minZ);
      const colSpeed = 0.7 + Math.random() * 1.45;
      const startY = (Math.random() - 0.5) * spreadY * 1.4;
      const scale = 11 + Math.random() * 5;

      for (let r = 0; r < itemsPerColumn; r++) {
        const isHead = r === 0;
        const digit = Math.random() > 0.5 ? 1 : 0;
        const baseMat = isHead ? headMats[digit] : trailMats[digit];
        const sprite = new THREE.Sprite(baseMat);

        const y = startY + r * verticalSpacing;
        sprite.position.set(colX, y, colZ);
        sprite.scale.set(scale, scale, 1);

        // Fade tail glyphs progressively
        if (!isHead) {
          const cloned = baseMat.clone();
          cloned.opacity = Math.max(0.08, 0.52 * (1 - r / itemsPerColumn));
          sprite.material = cloned;
        }

        scene.add(sprite);
        bits.push({
          x: colX,
          y,
          z: colZ,
          speed: colSpeed,
          isHead,
          sprite,
          flipCooldown: 12 + Math.floor(Math.random() * 40),
        });
      }
    }

    // Subtle mouse parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - window.innerWidth / 2) * 0.08;
      mouseY = (event.clientY - window.innerHeight / 2) * 0.06;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || 600;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener("resize", handleResize);

    // Initial frame
    renderer.render(scene, camera);

    let animationFrameId = 0;
    const topBound = spreadY * 0.85;
    const bottomBound = -spreadY * 0.85;

    if (!prefersReducedMotion) {
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);

        targetX += (mouseX - targetX) * 0.04;
        targetY += (mouseY - targetY) * 0.04;
        camera.position.x += (targetX - camera.position.x) * 0.05;
        camera.position.y += (-targetY - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        for (let i = 0; i < bits.length; i++) {
          const item = bits[i];
          item.y -= item.speed;

          if (item.y < bottomBound) {
            item.y = topBound;
          }

          item.sprite.position.y = item.y;

          // Randomly flip between 0 and 1 for authentic hacking rain feel
          item.flipCooldown -= 1;
          if (item.flipCooldown <= 0) {
            const nextDigit = Math.random() > 0.5 ? 1 : 0;
            const mat = item.sprite.material as THREE.SpriteMaterial;
            if (item.isHead) {
              mat.map = nextDigit === 1 ? tex1Head : tex0Head;
            } else {
              mat.map = nextDigit === 1 ? tex1Trail : tex0Trail;
            }
            item.flipCooldown = 14 + Math.floor(Math.random() * 50);
          }
        }

        renderer.render(scene, camera);
      };

      animate();
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      bits.forEach((b) => {
        if (!b.isHead) {
          (b.sprite.material as THREE.SpriteMaterial).dispose();
        }
      });
      trailMats.forEach((m) => m.dispose());
      headMats.forEach((m) => m.dispose());
      tex0Trail.dispose();
      tex1Trail.dispose();
      tex0Head.dispose();
      tex1Head.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    />
  );
}
