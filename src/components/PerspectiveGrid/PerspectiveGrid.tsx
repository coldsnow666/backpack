"use client";

import { useRef, useEffect, useCallback } from "react";
import styles from "./PerspectiveGrid.module.css";

interface Dot {
  x: number;
  y: number;
  speed: number;
  opacity: number;
  horizontal: boolean;
  progress: number;
  lineIndex: number;
}

const GRID_COLOR = "rgba(40, 100, 200, 0.3)";
const DOT_COLOR_R = 180;
const DOT_COLOR_G = 210;
const DOT_COLOR_B = 255;
const DOT_COUNT = 28;
const VANISH_Y = 0.35;
const HORIZON_Y_RATIO = 0.0;
const BOTTOM_Y_RATIO = 1.0;
const H_LINES = 14;
const V_LINES = 20;

function createDot(w: number, h: number): Dot {
  const horizontal = Math.random() > 0.45;
  const lineIndex = horizontal
    ? Math.floor(Math.random() * H_LINES)
    : Math.floor(Math.random() * V_LINES);
  return {
    x: 0,
    y: 0,
    speed: 0.15 + Math.random() * 0.4,
    opacity: 0.3 + Math.random() * 0.7,
    horizontal,
    progress: Math.random(),
    lineIndex,
  };
}

export default function PerspectiveGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<Dot[]>([]);
  const animRef = useRef<number>(0);
  const sizeRef = useRef({ w: 0, h: 0 });

  const getHLineY = useCallback((index: number, h: number) => {
    const vanishY = h * VANISH_Y;
    const bottomY = h * BOTTOM_Y_RATIO;
    const t = index / (H_LINES - 1);
    const curved = t * t;
    return vanishY + curved * (bottomY - vanishY);
  }, []);

  const getVLinePoints = useCallback((index: number, w: number, h: number) => {
    const vanishX = w * 0.5;
    const vanishY = h * HORIZON_Y_RATIO;
    const spread = w * 1.6;
    const bottomX = vanishX - spread / 2 + (index / (V_LINES - 1)) * spread;
    const bottomY = h * BOTTOM_Y_RATIO;
    return { x1: vanishX, y1: vanishY, x2: bottomX, y2: bottomY };
  }, []);

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number, dt: number) => {
    ctx.clearRect(0, 0, w, h);

    const vanishX = w * 0.5;
    const vanishY = h * VANISH_Y;

    ctx.lineWidth = 1;

    for (let i = 0; i < H_LINES; i++) {
      const y = getHLineY(i, h);
      const ratio = (y - vanishY) / (h - vanishY);
      const halfWidth = (w * 0.5) * (0.1 + ratio * 1.4);
      const alpha = 0.15 + ratio * 0.25;
      ctx.strokeStyle = `rgba(40, 100, 200, ${alpha})`;
      ctx.beginPath();
      ctx.moveTo(vanishX - halfWidth, y);
      ctx.lineTo(vanishX + halfWidth, y);
      ctx.stroke();
    }

    for (let i = 0; i < V_LINES; i++) {
      const { x1, y1, x2, y2 } = getVLinePoints(i, w, h);
      const clampedY1 = Math.max(y1, vanishY);
      const t1 = y2 !== y1 ? (clampedY1 - y1) / (y2 - y1) : 0;
      const cx1 = x1 + (x2 - x1) * t1;
      ctx.strokeStyle = GRID_COLOR;
      ctx.beginPath();
      ctx.moveTo(cx1, clampedY1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    const dots = dotsRef.current;
    for (let i = 0; i < dots.length; i++) {
      const dot = dots[i];
      dot.progress += dot.speed * dt * 0.001;
      if (dot.progress > 1) {
        dot.progress = 0;
        dot.lineIndex = dot.horizontal
          ? Math.floor(Math.random() * H_LINES)
          : Math.floor(Math.random() * V_LINES);
        dot.speed = 0.15 + Math.random() * 0.4;
        dot.opacity = 0.3 + Math.random() * 0.7;
      }

      const p = dot.progress;

      if (dot.horizontal) {
        const y = getHLineY(dot.lineIndex, h);
        const ratio = (y - vanishY) / (h - vanishY);
        const halfWidth = (w * 0.5) * (0.1 + ratio * 1.4);
        dot.x = (vanishX - halfWidth) + p * (halfWidth * 2);
        dot.y = y;
      } else {
        const { x1, y1, x2, y2 } = getVLinePoints(dot.lineIndex, w, h);
        const clampedY1 = Math.max(y1, vanishY);
        const t1 = y2 !== y1 ? (clampedY1 - y1) / (y2 - y1) : 0;
        const cx1 = x1 + (x2 - x1) * t1;
        dot.x = cx1 + (x2 - cx1) * p;
        dot.y = clampedY1 + (y2 - clampedY1) * p;
      }

      const edgeFade = Math.min(p * 5, (1 - p) * 5, 1);
      const depthRatio = (dot.y - vanishY) / (h - vanishY);
      const size = 1 + depthRatio * 2.5;
      const alpha = dot.opacity * edgeFade * (0.3 + depthRatio * 0.7);

      ctx.beginPath();
      ctx.arc(dot.x, dot.y, size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${DOT_COLOR_R}, ${DOT_COLOR_G}, ${DOT_COLOR_B}, ${alpha})`;
      ctx.fill();

      if (alpha > 0.3) {
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, size * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${DOT_COLOR_R}, ${DOT_COLOR_G}, ${DOT_COLOR_B}, ${alpha * 0.15})`;
        ctx.fill();
      }
    }
  }, [getHLineY, getVLinePoints]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sizeRef.current = { w: rect.width, h: rect.height };
    };

    resize();
    window.addEventListener("resize", resize);

    const { w, h } = sizeRef.current;
    dotsRef.current = Array.from({ length: DOT_COUNT }, () => createDot(w, h));

    let lastTime = performance.now();
    const loop = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;
      const { w, h } = sizeRef.current;
      draw(ctx, w, h, dt);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [draw]);

  return <canvas ref={canvasRef} className={styles.grid} />;
}
