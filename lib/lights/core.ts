/** The lights: small dots on a canvas that move from one picture to the next. */
export interface Dot {
  x: number;
  y: number;
  /** Radius and opacity. */
  r: number;
  a: number;
  /** 1 for amber, 0 for mint. */
  c: number;
  /** Distance from the centre of a ripple, so the dot can ride the wave. */
  w?: number;
  /** Where a star is in its twinkle. */
  tw?: number | null;
}

/** Every picture is drawn on a board this size and scaled to fit. */
export const BOARD_W = 1520;
export const BOARD_H = 1700;
export const MINT = "#c9f5e4";
export const AMBER = "#ffd98a";

export const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const ease = (v: number) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};

/** Clears the canvas and draws at the screen's own sharpness, so the lights stay clean at any size. */
export function pen(el: HTMLCanvasElement, w: number, h: number): CanvasRenderingContext2D {
  const k = Math.min(1, Math.min(el.clientWidth / w, el.clientHeight / h) * (window.devicePixelRatio || 1)) || 1,
    W2 = Math.round(w * k);
  if (el.width !== W2) {
    el.width = W2;
    el.height = Math.round(h * k);
  }
  const c = el.getContext("2d")!;
  c.setTransform(k, 0, 0, k, 0, 0);
  c.clearRect(0, 0, w, h);
  return c;
}

/** Repeatable random numbers, so a picture looks the same on every visit. */
export function random(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** Spreads a list of points over exactly n lights, top to bottom, so the lights flow instead of crossing. */
export function fit(points: Dot[], n: number): Dot[] {
  points.sort((a, b) => a.y - b.y || a.x - b.x);
  const out: Dot[] = [];
  for (let i = 0; i < n; i++) out.push(points[Math.floor((i * points.length) / n)]);
  return out;
}

export type Drawing = (c: CanvasRenderingContext2D) => void;

/** Turns a simple drawing into lights: whatever is painted becomes a dot, and amber stays amber. */
export function stamp(n: number, draw: Drawing, gap = 12): Dot[] {
  const el = document.createElement("canvas");
  el.width = 760;
  el.height = 850;
  const c = el.getContext("2d", { willReadFrequently: true })!;
  c.scale(0.5, 0.5);
  c.lineCap = c.lineJoin = "round";
  c.fillStyle = c.strokeStyle = "#fff";
  draw(c);
  const px = c.getImageData(0, 0, 760, 850).data;
  const pts: Dot[] = [];
  for (let y = 6; y < 1700; y += gap)
    for (let x = 6; x < 1520; x += gap) {
      const i = ((y >> 1) * 760 + (x >> 1)) * 4,
        v = px[i + 3] / 255;
      if (v > 0.12) pts.push({ x, y, r: 1.6 + v * 3.2, a: 0.25 + v * 0.75, c: px[i + 2] < 190 ? 1 : 0 });
    }
  return fit(pts, n);
}
