"use client";

import { useEffect, useRef } from "react";
import { AMBER, BOARD_H, BOARD_W, MINT, clamp, ease, pen, type Dot } from "@/lib/lights/core";
import type { PictureName, SceneName } from "@/lib/lights/scenes";

interface StageProps {
  scene: SceneName | PictureName[];
  /** What the lights show, for people who can't see them. */
  label: string;
  className?: string;
  /** One <Step> per picture in the scene. */
  children: React.ReactNode;
}

interface Light {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

/** Lights pinned beside the words. As each step scrolls by, they move into its picture. */
export default function Stage({ scene, label, className = "", children }: StageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // A list is a new object on every render, so the effect below compares its names instead.
  const key = typeof scene === "string" ? scene : scene.join();

  useEffect(() => {
    const stage = stageRef.current!;
    const steps = stepsRef.current!;
    const canvas = canvasRef.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pictures: Dot[][] = [];
    let lights: Light[] = [];
    let mouse: { x: number; y: number } | null = null;
    let raf = 0;
    let stopped = false;

    /** Which step the reader is on, from where the steps sit against the pinned lights. */
    const progress = () => {
      const pin = canvas.parentElement!;
      const stacked = pin.offsetWidth >= stage.offsetWidth - 2;
      const line = stacked ? pin.offsetHeight : 0;
      let p = 0;
      for (let i = 0; i < steps.children.length; i++) {
        const b = steps.children[i].getBoundingClientRect();
        if (b.top <= line) p = i + clamp((line - b.top) / b.height);
      }
      return Math.min(pictures.length - 1, p);
    };

    const draw = (t: number, p: number) => {
      const k = Math.max(0, Math.min(pictures.length - 2, Math.floor(p)));
      const f = ease((p - k - 0.2) / 0.6);
      const from = pictures[k];
      const to = pictures[k + 1] ?? from;
      const c = pen(canvas, BOARD_W, BOARD_H);
      for (let i = 0; i < lights.length; i++) {
        const d = lights[i];
        const a = from[i];
        const b = to[i];
        let x = a.x + (b.x - a.x) * f;
        let y = a.y + (b.y - a.y) * f;
        if (still) {
          d.x = x;
          d.y = y;
        } else {
          const wave =
            (a.w ? Math.sin(a.w / 46 - t / 620) * 15 * (1 - f) : 0) + (b.w ? Math.sin(b.w / 46 - t / 620) * 15 * f : 0);
          x += Math.sin(t / 1400 + y / 90) * 3;
          y += Math.cos(t / 1700 + x / 110) * 3 + wave;
          if (mouse) {
            const dx = d.x - mouse.x;
            const dy = d.y - mouse.y;
            const q = dx * dx + dy * dy;
            if (q < 220 * 220) {
              const l = Math.sqrt(q) || 1;
              const push = (1 - l / 220) * 9;
              d.vx += (dx / l) * push;
              d.vy += (dy / l) * push;
            }
          }
          d.vx = (d.vx + (x - d.x) * 0.045) * 0.82;
          d.vy = (d.vy + (y - d.y) * 0.045) * 0.82;
          d.x += d.vx;
          d.y += d.vy;
        }
        const near = f > 0.5 ? b : a;
        let alpha = a.a + (b.a - a.a) * f;
        if (near.tw != null && !still) alpha *= 0.8 + 0.2 * Math.sin(t / 900 + near.tw);
        c.globalAlpha = alpha;
        c.fillStyle = near.c ? AMBER : MINT;
        c.beginPath();
        c.arc(d.x, d.y, a.r + (b.r - a.r) * f, 0, 6.29);
        c.fill();
      }
    };

    const frame = (t: number) => {
      if (!pictures.length) return;
      const b = stage.getBoundingClientRect();
      if (b.bottom > 0 && b.top < window.innerHeight) draw(t, progress());
    };
    const loop = (t: number) => {
      frame(t);
      raf = requestAnimationFrame(loop);
    };
    const redraw = () => frame(0);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const b = canvas.getBoundingClientRect();
      const s = Math.min(b.width / BOARD_W, b.height / BOARD_H);
      mouse = {
        x: (e.clientX - b.left - (b.width - BOARD_W * s) / 2) / s,
        y: (e.clientY - b.bottom + BOARD_H * s) / s,
      };
    };
    const onLeave = () => {
      mouse = null;
    };

    // The pictures load after the words, so they never hold up the page.
    import("@/lib/lights/scenes").then(({ buildScene }) => {
      if (stopped) return;
      pictures = buildScene(scene);
      lights = pictures[0].map((d) => ({ x: d.x, y: d.y, vx: 0, vy: 0 }));
      if (still) {
        redraw();
        window.addEventListener("scroll", redraw, { passive: true });
        window.addEventListener("resize", redraw);
      } else {
        raf = requestAnimationFrame(loop);
      }
    });
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", redraw);
      window.removeEventListener("resize", redraw);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <div ref={stageRef} className={`stage ${className}`}>
      <div className="stage-pin">
        <canvas ref={canvasRef} width={BOARD_W} height={BOARD_H} role="img" aria-label={label} />
      </div>
      <div ref={stepsRef} className="stage-steps">
        {children}
      </div>
    </div>
  );
}
