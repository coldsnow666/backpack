"use client";

import { useRef, useEffect, useCallback } from "react";
import styles from "./Starfield.module.css";

interface Star {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  driftX: number;
  driftY: number;
}

const STAR_COUNT = 35;

function createStar(w: number, h: number): Star {
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    size: 0.3 + Math.random() * 0.7,
    baseAlpha: 0.4 + Math.random() * 0.55,
    phase: Math.random() * Math.PI * 2,
    speed: 0.3 + Math.random() * 0.8,
    driftX: (Math.random() - 0.5) * 0.15,
    driftY: (Math.random() - 0.5) * 0.08,
  };
}

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const animRef = useRef<number>(0);
  const sizeRef = useRef({ w: 0, h: 0 });

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number, time: number) => {
    ctx.clearRect(0, 0, w, h);

    const stars = starsRef.current;
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];

      s.x += s.driftX;
      s.y += s.driftY;
      if (s.x < -5) s.x = w + 5;
      if (s.x > w + 5) s.x = -5;
      if (s.y < -5) s.y = h + 5;
      if (s.y > h + 5) s.y = -5;

      const twinkle = Math.sin(time * 0.001 * s.speed + s.phase);
      const alpha = s.baseAlpha * (0.4 + 0.6 * (twinkle * 0.5 + 0.5));

      const verticalFade = 1 - Math.pow(s.y / h, 1.5);
      const finalAlpha = alpha * verticalFade;

      if (finalAlpha < 0.02) continue;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(220, 235, 255, ${finalAlpha})`;
      ctx.fill();
    }
  }, []);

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
    starsRef.current = Array.from({ length: STAR_COUNT }, () => createStar(w, h));

    const loop = (now: number) => {
      const { w, h } = sizeRef.current;
      draw(ctx, w, h, now);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [draw]);

  return <canvas ref={canvasRef} className={styles.starfield} />;
}
