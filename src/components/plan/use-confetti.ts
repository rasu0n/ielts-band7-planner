"use client";

import { useCallback, useEffect, useRef } from "react";

// Lightweight canvas confetti — no external dependency.
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  size: number;
  color: string;
  shape: "rect" | "circle";
  life: number;
}

const COLORS = [
  "#8b5cf6",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#3b82f6",
  "#ef4444",
  "#fbbf24",
];

export function useConfetti() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const endAtRef = useRef<number>(0);
  const tickRef = useRef<(() => void) | null>(null);

  const getCanvas = useCallback(() => {
    if (typeof document === "undefined") return null;
    if (canvasRef.current) return canvasRef.current;
    const c = document.createElement("canvas");
    c.style.cssText =
      "position:fixed;inset:0;pointer-events:none;z-index:9999;width:100vw;height:100vh;";
    document.body.appendChild(c);
    canvasRef.current = c;
    return c;
  }, []);

  const resize = useCallback(() => {
    const c = canvasRef.current;
    if (!c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = window.innerWidth * dpr;
    c.height = window.innerHeight * dpr;
    const ctx = c.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }, []);

  const stop = useCallback(() => {
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const cleanup = useCallback(() => {
    stop();
    if (canvasRef.current && canvasRef.current.parentNode) {
      canvasRef.current.parentNode.removeChild(canvasRef.current);
    }
    canvasRef.current = null;
    particlesRef.current = [];
  }, [stop]);

  // Define the tick loop via ref so it can self-reference without forward-declaration issues
  const tick = useCallback(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
    const now = performance.now();
    const alive = particlesRef.current.filter(
      (p) => p.life > 0 && p.y < window.innerHeight + 40
    );
    for (const p of alive) {
      p.vy += 0.18; // gravity
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      p.life -= 1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 40));
      ctx.fillStyle = p.color;
      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      }
      ctx.restore();
    }
    particlesRef.current = alive;
    if (now < endAtRef.current || particlesRef.current.length > 0) {
      rafRef.current = requestAnimationFrame(() => tickRef.current?.());
    } else {
      cleanup();
    }
  }, [cleanup]);

  // Keep the ref in sync
  useEffect(() => {
    tickRef.current = tick;
  }, [tick]);

  const burst = useCallback(
    (opts?: { count?: number; x?: number; y?: number; spread?: number }) => {
      const c = getCanvas();
      if (!c) return;
      resize();
      const count = opts?.count ?? 80;
      const x = opts?.x ?? window.innerWidth / 2;
      const y = opts?.y ?? window.innerHeight / 3;
      const spread = opts?.spread ?? Math.PI / 2;
      const newParticles: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * spread;
        const speed = 6 + Math.random() * 8;
        newParticles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.3,
          size: 6 + Math.random() * 8,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          shape: Math.random() > 0.4 ? "rect" : "circle",
          life: 80 + Math.random() * 40,
        });
      }
      particlesRef.current = [...particlesRef.current, ...newParticles];
      endAtRef.current = performance.now() + 1500;
      stop();
      rafRef.current = requestAnimationFrame(() => tickRef.current?.());
    },
    [getCanvas, resize, stop]
  );

  useEffect(() => {
    return () => cleanup();
  }, [cleanup]);

  return { burst, cleanup };
}
