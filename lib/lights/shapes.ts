import { fit, random, type Dot } from "./core";

/** Pictures made by calculation. Each one returns exactly n lights. */

export function ripples(n: number): Dot[] {
  const pts: Dot[] = [],
    rings = 11;
  for (let k = 0; k < rings; k++) {
    const rx = 40 + k * 66,
      count = Math.round(rx * 1.9);
    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 2;
      pts.push({
        x: 760 + Math.cos(t) * rx,
        y: 960 + Math.sin(t) * rx * 0.44,
        r: 5.4 - k * 0.32,
        a: 1 - k * 0.07,
        c: k === 0 ? 1 : 0,
        w: rx,
      });
    }
  }
  return fit(pts, n);
}

export function site(n: number): Dot[] {
  const pts: Dot[] = [];
  const fill = (x0: number, y0: number, x1: number, y1: number, s: number, r: number, a: number, c: number) => {
    for (let y = y0; y <= y1; y += s) for (let x = x0; x <= x1; x += s) pts.push({ x, y, r, a, c });
  };
  fill(130, 470, 1390, 482, 12, 3.6, 0.9, 0);
  fill(130, 1390, 1390, 1402, 12, 3.6, 0.9, 0);
  fill(130, 482, 142, 1390, 12, 3.6, 0.9, 0);
  fill(1378, 482, 1390, 1390, 12, 3.6, 0.9, 0);
  fill(130, 560, 1390, 560, 12, 2.6, 0.7, 0);
  for (const x of [180, 220, 260]) fill(x, 514, x + 12, 526, 12, 6, 1, 0);
  fill(210, 660, 700, 708, 12, 5, 1, 0);
  fill(210, 744, 600, 792, 12, 5, 1, 0);
  fill(210, 860, 720, 860, 12, 3, 0.7, 0);
  fill(210, 896, 690, 896, 12, 3, 0.7, 0);
  fill(210, 932, 560, 932, 12, 3, 0.7, 0);
  fill(210, 1010, 470, 1082, 12, 5.4, 1, 1);
  for (let y = 650; y <= 1090; y += 14)
    for (let x = 810; x <= 1310; x += 14) {
      const sun = Math.hypot(x - 1160, y - 790) < 78,
        hill = y > 980 - Math.sin((x - 810) / 160) * 60;
      pts.push({ x, y, r: sun ? 6 : hill ? 5.4 : 2, a: sun || hill ? 1 : 0.5, c: sun ? 1 : 0 });
    }
  for (const x of [210, 595, 980]) fill(x, 1180, x + 330, 1312, 16, 3.4, 0.6, 0);
  return fit(pts, n);
}

interface Star {
  x: number;
  y: number;
  lit: boolean;
  size: number;
  tw: number;
}

export function sky(n: number): Dot[] {
  const rnd = random(77),
    stars: Star[] = [];
  while (stars.length < 132) {
    let best: Star | undefined,
      far = -1;
    for (let k = 0; k < 14; k++) {
      const s: Star = { lit: false, size: 0, tw: 0, x: 60 + rnd() * 1400, y: 170 + rnd() * 1430 };
      const d = stars.reduce((m, o) => Math.min(m, Math.hypot(o.x - s.x, o.y - s.y)), 1e9);
      if (d > far) {
        far = d;
        best = s;
      }
    }
    if (!best) break;
    best.lit = stars.length < 93;
    best.size = best.lit ? 6 + rnd() * 8 : 4;
    best.tw = rnd() * 6.28;
    stars.push(best);
  }
  stars.sort((a, b) => a.y - b.y);
  const out: Dot[] = [];
  for (let i = 0; i < n; i++) {
    const s = stars[Math.floor((i * 132) / n)],
      t = rnd() * 6.28,
      q = Math.sqrt(rnd()) * s.size;
    out.push({
      x: s.x + Math.cos(t) * q,
      y: s.y + Math.sin(t) * q,
      r: 2.4,
      a: s.lit ? 0.95 : 0.16,
      c: s.lit ? 1 : 0,
      tw: s.lit ? s.tw : null,
    });
  }
  return out;
}

/** One small person: a round head and shoulders. */
function person(pts: Dot[], x: number, y: number, s: number, c: number, a: number) {
  for (let v = -18; v <= 18; v += 9)
    for (let u = -18; u <= 18; u += 9)
      if (u * u + v * v < 410) pts.push({ x: x + u * s, y: y + v * s, r: 4.2 * s, a, c });
  for (let v = 0; v <= 54; v += 9)
    for (let u = -36; u <= 36; u += 9)
      if ((u / 40) ** 2 + ((54 - v) / 57) ** 2 < 1) pts.push({ x: x + u * s, y: y + (34 + v) * s, r: 4.2 * s, a, c });
}

export function crowd(n: number): Dot[] {
  const pts: Dot[] = [],
    rnd = random(41);
  for (let row = 0; row < 8; row++)
    for (let i = 0; i < 9; i++) {
      const near = row / 7,
        s = 0.72 + near * 0.62;
      const x = 100 + i * 165 + (row % 2) * 82 + (rnd() - 0.5) * 60,
        y = 300 + row * 158 + (rnd() - 0.5) * 34;
      const you = [
        [2, 3],
        [4, 6],
        [6, 2],
      ].some(([r, k]) => r === row && k === i);
      if (x < 1470) person(pts, x, y, s, you ? 1 : 0, you ? 1 : 0.32 + near * 0.42);
    }
  return fit(pts, n);
}

/** People arriving at a website. */
export function arriving(n: number): Dot[] {
  const pts: Dot[] = site(4200).map((d) => ({
    ...d,
    x: 760 + (d.x - 760) * 0.74,
    y: 230 + (d.y - 470) * 0.74,
    r: d.r * 0.8,
  }));
  const rnd = random(19);
  for (let row = 0; row < 5; row++) {
    const count = 3 + row,
      s = 0.7 + row * 0.13;
    for (let i = 0; i < count; i++)
      person(
        pts,
        760 + (i - (count - 1) / 2) * (118 + row * 20) + (rnd() - 0.5) * 24,
        1010 + row * 128,
        s,
        (row + i) % 3 === 0 ? 1 : 0,
        0.95,
      );
  }
  return fit(pts, n);
}

export function globe(n: number): Dot[] {
  const pts: Dot[] = [],
    rnd = random(9);
  for (let i = 0; i < 2600; i++) {
    const v = 1 - (2 * (i + 0.5)) / 2600,
      r = Math.sqrt(1 - v * v),
      t = i * 2.39996,
      z = Math.sin(t) * r,
      x = Math.cos(t) * r;
    pts.push({
      x: 760 + x * 640,
      y: 930 + (v * 0.94 + z * 0.34) * 600,
      r: z > 0 ? 4.4 : 2,
      a: z > 0 ? 0.35 + z * 0.55 : 0.14,
      c: 0,
    });
  }
  for (let k = 0; k < 16; k++) {
    const t = 0.35 + rnd() * 2.4,
      v = (rnd() - 0.5) * 1.3,
      r = Math.sqrt(1 - v * v),
      x = Math.cos(t) * r,
      z = Math.sin(t) * r;
    for (let j = 0; j < 40; j++) {
      const q = rnd() * 6.28,
        m = Math.sqrt(rnd()) * 22;
      pts.push({
        x: 760 + x * 640 + Math.cos(q) * m,
        y: 930 + (v * 0.94 + z * 0.34) * 600 + Math.sin(q) * m,
        r: 4,
        a: 1,
        c: 1,
      });
    }
  }
  return fit(pts, n);
}

/** Exactly 120 people, in ten rows of twelve. */
export function team(n: number): Dot[] {
  const pts: Dot[] = [];
  for (let i = 0; i < 120; i++) person(pts, 90 + (i % 12) * 121, 330 + Math.floor(i / 12) * 134, 1, 0, 0.85);
  return fit(pts, n);
}

/** The sun over the sea. */
export function wave(n: number): Dot[] {
  const pts: Dot[] = [];
  for (let k = 0; k < 26; k++)
    for (let x = 20; x <= 1500; x += 13) {
      const near = k / 25,
        y = 700 + k * 36 + Math.sin(x / (150 + near * 90) + k * 0.55) * (16 + near * 44);
      pts.push({ x, y, r: 1.6 + near * 3.2, a: 0.25 + near * 0.6, c: 0, w: x + k * 40 });
    }
  for (let y = 380; y < 720; y += 13)
    for (let x = 500; x < 1020; x += 13)
      if (Math.hypot(x - 760, y - 640) < 215 && y < 690) pts.push({ x, y, r: 5, a: 1, c: 1 });
  return fit(pts, n);
}
