"use client";

import { useEffect, useRef } from "react";
import { BOARD_H, BOARD_W, MINT, ease, pen } from "@/lib/lights/core";

const PHOTO = "/images/site/eitan-cutout.webp";
/** The size of the photo the face was made from. The two line up when drawn on it. */
const PHOTO_W = 604;
const PHOTO_H = 770;

/** Eitan's face in lights, turning into the real photo as it scrolls into view. */
export default function FaceToPhoto({
  label = "Eitan’s face in small lights, turning into a photo of Eitan smiling",
}: {
  label?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const box = canvas.parentElement!;
    let raf = 0;
    let stopped = false;
    let cleanup = () => {};

    const photo = new Image();
    photo.src = PHOTO;

    import("@/lib/lights/face").then(({ face, FACE_COLUMNS, FACE_STEP, FACE_X, FACE_Y }) => {
      if (stopped) return;
      const dots = face();
      const k = (FACE_STEP * FACE_COLUMNS) / PHOTO_W;

      const draw = () => {
        raf = 0;
        const b = box.getBoundingClientRect();
        const vh = window.innerHeight;
        if (b.bottom <= 0 || b.top >= vh) return;
        const loaded = photo.complete && photo.naturalWidth > 0;
        const q = loaded ? ease(((vh - b.top) / Math.min(vh, b.height) - 0.45) / 0.5) : 0;
        const c = pen(canvas, BOARD_W, BOARD_H);
        if (q > 0) {
          c.globalAlpha = q;
          c.drawImage(photo, FACE_X - FACE_STEP / 2, FACE_Y - FACE_STEP / 2 - 10 * k, PHOTO_W * k, PHOTO_H * k);
        }
        if (q >= 1) return;
        c.fillStyle = MINT;
        for (const d of dots) {
          c.globalAlpha = d.a * (1 - q);
          c.beginPath();
          c.arc(d.x, d.y, d.r, 0, 6.29);
          c.fill();
        }
      };
      const request = () => {
        if (!raf) raf = requestAnimationFrame(draw);
      };
      photo.addEventListener("load", request);
      window.addEventListener("scroll", request, { passive: true });
      window.addEventListener("resize", request);
      cleanup = () => {
        photo.removeEventListener("load", request);
        window.removeEventListener("scroll", request);
        window.removeEventListener("resize", request);
      };
      request();
    });

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      cleanup();
    };
  }, []);

  return (
    <div className="face-photo">
      <canvas
        ref={canvasRef}
        width={BOARD_W}
        height={BOARD_H}
        role="img"
        aria-label={label}
      />
    </div>
  );
}
