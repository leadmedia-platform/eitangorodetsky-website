import { AMBER as AM, type Drawing } from "./core";

/** Pictures drawn by hand, then turned into lights by stamp(). */

/** An open door. */
export const door: Drawing = (c) => {
  c.lineWidth = 26;
  c.strokeRect(430, 420, 620, 1110);
  c.fillStyle = AM;
  c.beginPath();
  c.moveTo(456, 446);
  c.lineTo(1024, 446);
  c.lineTo(1024, 1504);
  c.lineTo(456, 1504);
  c.fill();
  c.globalAlpha = 0.45;
  c.beginPath();
  c.moveTo(440, 1548);
  c.lineTo(1040, 1548);
  c.lineTo(1330, 1690);
  c.lineTo(150, 1690);
  c.fill();
  c.globalAlpha = 1;
  c.globalCompositeOperation = "destination-out";
  c.beginPath();
  c.moveTo(1050, 400);
  c.lineTo(840, 520);
  c.lineTo(840, 1640);
  c.lineTo(1050, 1530);
  c.fill();
  c.globalCompositeOperation = "source-over";
  c.fillStyle = "#fff";
  c.globalAlpha = 0.62;
  c.beginPath();
  c.moveTo(1050, 418);
  c.lineTo(850, 520);
  c.lineTo(850, 1650);
  c.lineTo(1050, 1532);
  c.fill();
  c.globalAlpha = 1;
  c.beginPath();
  c.arc(890, 1080, 20, 0, 7);
  c.fill();
};

/** A removals truck. */
export const truck: Drawing = (c) => {
  c.globalAlpha = 0.75;
  c.fillRect(110, 640, 860, 560);
  c.globalAlpha = 1;
  c.lineWidth = 22;
  c.strokeRect(110, 640, 860, 560);
  c.beginPath();
  c.moveTo(1000, 800);
  c.lineTo(1210, 800);
  c.lineTo(1390, 1000);
  c.lineTo(1410, 1200);
  c.lineTo(1000, 1200);
  c.closePath();
  c.fill();
  c.globalCompositeOperation = "destination-out";
  c.beginPath();
  c.moveTo(1050, 850);
  c.lineTo(1190, 850);
  c.lineTo(1310, 990);
  c.lineTo(1050, 990);
  c.fill();
  for (const x of [340, 1200]) {
    c.beginPath();
    c.arc(x, 1220, 128, 0, 7);
    c.fill();
  }
  c.globalCompositeOperation = "source-over";
  for (const x of [340, 1200]) {
    c.beginPath();
    c.arc(x, 1220, 98, 0, 7);
    c.fill();
    c.globalCompositeOperation = "destination-out";
    c.beginPath();
    c.arc(x, 1220, 38, 0, 7);
    c.fill();
    c.globalCompositeOperation = "source-over";
  }
  c.globalCompositeOperation = "destination-out";
  c.fillRect(395, 760, 300, 310);
  c.globalCompositeOperation = "source-over";
  c.fillStyle = AM;
  c.beginPath();
  c.moveTo(545, 780);
  c.lineTo(690, 900);
  c.lineTo(655, 900);
  c.lineTo(655, 1050);
  c.lineTo(435, 1050);
  c.lineTo(435, 900);
  c.lineTo(400, 900);
  c.fill();
  c.globalAlpha = 0.35;
  c.fillStyle = "#fff";
  c.fillRect(60, 1334, 1400, 10);
};

/** A gum tree on a hill. */
export const gum: Drawing = (c) => {
  c.lineWidth = 46;
  c.beginPath();
  c.moveTo(730, 1420);
  c.bezierCurveTo(780, 1200, 700, 1080, 770, 860);
  c.stroke();
  c.lineWidth = 26;
  for (const [x, y, ex, ey] of [
    [742, 1080, 430, 800],
    [758, 960, 1080, 720],
    [770, 870, 700, 560],
    [770, 870, 900, 540],
  ]) {
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo((x + ex) / 2, ey + (y - ey) * 0.35, ex, ey);
    c.stroke();
  }
  // Loose clumps of leaves with sky between them, the way gum trees grow.
  for (const [x, y, w, h] of [
    [420, 780, 150, 120],
    [560, 610, 165, 140],
    [720, 430, 185, 150],
    [905, 520, 150, 135],
    [1080, 690, 165, 135],
    [880, 740, 95, 75],
    [600, 850, 90, 70],
  ]) {
    c.globalAlpha = 0.55;
    c.beginPath();
    c.ellipse(x, y, w, h, -0.08, 0, 7);
    c.fill();
    c.globalAlpha = 1;
    c.beginPath();
    c.ellipse(x - w * 0.12, y - h * 0.3, w * 0.7, h * 0.5, -0.08, 0, 7);
    c.fill();
  }
  c.globalAlpha = 0.45;
  c.beginPath();
  c.moveTo(60, 1500);
  c.quadraticCurveTo(760, 1330, 1460, 1500);
  c.lineTo(1460, 1530);
  c.quadraticCurveTo(760, 1400, 60, 1530);
  c.fill();
  // Someone lying in the shade.
  c.globalAlpha = 1;
  c.fillStyle = c.strokeStyle = AM;
  c.beginPath();
  c.arc(960, 1362, 40, 0, 7);
  c.fill();
  c.lineWidth = 46;
  c.beginPath();
  c.moveTo(1036, 1384);
  c.lineTo(1190, 1404);
  c.lineTo(1262, 1326);
  c.lineTo(1330, 1424);
  c.stroke();
};

/** A microphone on a stage, switched on. */
export const mic: Drawing = (c) => {
  const head = () => {
    c.beginPath();
    c.roundRect(590, 380, 340, 580, 170);
  };
  c.globalAlpha = 0.5;
  head();
  c.fill();
  c.globalAlpha = 1;
  c.save();
  head();
  c.clip();
  c.lineWidth = 15;
  for (let k = -700; k < 700; k += 74)
    for (const d of [1, -1]) {
      c.beginPath();
      c.moveTo(760 + k - 400 * d, 270);
      c.lineTo(760 + k + 400 * d, 1070);
      c.stroke();
    }
  c.restore();
  c.lineWidth = 22;
  head();
  c.stroke();
  c.fillStyle = AM;
  c.fillRect(580, 690, 360, 52);
  c.fillStyle = "#fff";
  c.lineWidth = 34;
  c.beginPath();
  c.moveTo(470, 760);
  c.lineTo(470, 800);
  c.arc(760, 800, 290, Math.PI, 0, true);
  c.lineTo(1050, 760);
  c.stroke();
  c.lineWidth = 40;
  c.beginPath();
  c.moveTo(760, 1100);
  c.lineTo(760, 1440);
  c.stroke();
  c.beginPath();
  c.ellipse(760, 1460, 270, 44, 0, 0, 7);
  c.fill();
  // The sound going out to the room.
  c.lineWidth = 18;
  for (const [r, a] of [
    [440, 0.6],
    [560, 0.35],
    [680, 0.2],
  ])
    for (const at of [0, Math.PI]) {
      c.globalAlpha = a;
      c.beginPath();
      c.arc(760, 670, r, at - 0.5, at + 0.5);
      c.stroke();
    }
};

/** New York at night, with one window lit. */
export const skyline: Drawing = (c) => {
  const towers = [
    [70, 1010, 150],
    [235, 860, 130],
    [380, 1080, 120],
    [515, 760, 150],
    [905, 900, 140],
    [1060, 700, 130],
    [1205, 980, 120],
    [1340, 830, 120],
  ];
  c.globalAlpha = 0.6;
  for (const [x, y, w] of towers) c.fillRect(x, y, w, 1440 - y);
  // The Empire State Building.
  c.globalAlpha = 0.95;
  c.fillRect(690, 800, 190, 640);
  c.fillRect(712, 640, 146, 160);
  c.fillRect(738, 540, 94, 100);
  c.fillRect(764, 470, 42, 70);
  c.fillRect(779, 330, 12, 140);
  c.globalCompositeOperation = "destination-out";
  c.globalAlpha = 1;
  for (const [x, y, w] of [...towers, [690, 800, 190]])
    for (let v = y + 48; v < 1400; v += 72) for (let u = x + 24; u < x + w - 30; u += 48) c.fillRect(u, v, 24, 36);
  c.fillRect(546, 1024, 96, 108);
  c.globalCompositeOperation = "source-over";
  c.fillStyle = AM;
  c.fillRect(558, 1036, 72, 84);
  c.globalAlpha = 0.35;
  c.fillStyle = "#fff";
  c.fillRect(40, 1464, 1440, 10);
};

/** A candle. */
export const flame: Drawing = (c) => {
  const drop = (w: number, top: number, base: number) => {
    c.beginPath();
    c.moveTo(760, top);
    c.bezierCurveTo(760 + w * 0.5, top + (base - top) * 0.42, 760 + w, base - w * 0.75, 760, base);
    c.bezierCurveTo(760 - w, base - w * 0.75, 760 - w * 0.35, top + (base - top) * 0.5, 760, top);
    c.fill();
  };
  c.globalAlpha = 0.16;
  c.beginPath();
  c.arc(760, 760, 470, 0, 7);
  c.fill();
  c.globalAlpha = 1;
  c.fillStyle = AM;
  drop(290, 400, 1010);
  c.fillStyle = "#fff";
  drop(130, 720, 1000);
  c.fillRect(752, 1000, 18, 80);
  c.globalAlpha = 0.8;
  c.fillRect(590, 1080, 340, 560);
};

/** A snowflake. */
export const flake: Drawing = (c) => {
  c.translate(760, 930);
  c.lineWidth = 26;
  for (let i = 0; i < 6; i++) {
    c.rotate(Math.PI / 3);
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(0, -600);
    for (const [y, l] of [
      [-230, 130],
      [-370, 160],
      [-500, 100],
    ]) {
      c.moveTo(-l, y - l * 0.62);
      c.lineTo(0, y);
      c.lineTo(l, y - l * 0.62);
    }
    c.stroke();
  }
  c.fillStyle = AM;
  c.beginPath();
  c.arc(0, 0, 62, 0, 7);
  c.fill();
};

/** A map pin. */
export const pin: Drawing = (c) => {
  c.globalAlpha = 0.3;
  c.lineWidth = 14;
  for (const r of [230, 420, 610]) {
    c.beginPath();
    c.ellipse(760, 1470, r, r * 0.3, 0, 0, 7);
    c.stroke();
  }
  c.globalAlpha = 1;
  c.beginPath();
  c.arc(760, 760, 330, Math.PI * 0.86, Math.PI * 0.14);
  c.quadraticCurveTo(960, 1190, 760, 1450);
  c.quadraticCurveTo(560, 1190, 446, 900);
  c.fill();
  c.globalCompositeOperation = "destination-out";
  c.beginPath();
  c.arc(760, 760, 150, 0, 7);
  c.fill();
  c.globalCompositeOperation = "source-over";
  c.fillStyle = AM;
  c.beginPath();
  c.arc(760, 760, 96, 0, 7);
  c.fill();
};

export const book: Drawing = (c) => {
  c.lineWidth = 20;
  for (const s of [-1, 1]) {
    c.beginPath();
    c.moveTo(760, 640);
    c.quadraticCurveTo(760 + s * 300, 520, 760 + s * 640, 620);
    c.lineTo(760 + s * 640, 1330);
    c.quadraticCurveTo(760 + s * 300, 1230, 760, 1350);
    c.closePath();
    c.globalAlpha = 0.14;
    c.fill();
    c.globalAlpha = 1;
    c.stroke();
    for (let i = 0; i < 6; i++) {
      const y = 740 + i * 88,
        e = i === 5 ? 330 : 560;
      c.globalAlpha = 0.85;
      c.strokeStyle = s === 1 && i === 2 ? AM : "#fff";
      c.beginPath();
      c.moveTo(760 + s * 90, y);
      c.quadraticCurveTo(760 + s * 300, y - 78, 760 + s * e, y - (i === 5 ? 60 : 26));
      c.stroke();
      c.strokeStyle = "#fff";
    }
  }
};

/** Two people side by side: Eitan and you. */
export const two: Drawing = (c) => {
  for (const [x, col] of [
    [470, "#fff"],
    [1050, AM],
  ] as const) {
    c.fillStyle = col;
    c.beginPath();
    c.arc(x, 720, 150, 0, 7);
    c.fill();
    c.beginPath();
    c.moveTo(x - 270, 1500);
    c.bezierCurveTo(x - 270, 1080, x - 170, 930, x, 930);
    c.bezierCurveTo(x + 170, 930, x + 270, 1080, x + 270, 1500);
    c.fill();
  }
};

/** A diver going down a line. */
export const diver: Drawing = (c) => {
  c.globalAlpha = 0.55;
  c.lineWidth = 12;
  c.beginPath();
  c.moveTo(1120, 60);
  c.lineTo(1120, 1690);
  c.stroke();
  c.globalAlpha = 1;
  c.translate(700, 900);
  c.rotate(0.16);
  c.beginPath();
  c.moveTo(-46, -170);
  c.lineTo(46, -170);
  c.quadraticCurveTo(50, 20, 92, 170);
  c.quadraticCurveTo(60, 226, 0, 226);
  c.quadraticCurveTo(-60, 226, -92, 170);
  c.quadraticCurveTo(-50, 20, -46, -170);
  c.fill();
  c.beginPath();
  c.ellipse(0, 306, 50, 62, 0, 0, 7);
  c.fill();
  c.lineWidth = 36;
  c.beginPath();
  c.moveTo(-78, 180);
  c.lineTo(-84, 330);
  c.lineTo(-12, 600);
  c.moveTo(78, 180);
  c.lineTo(84, 330);
  c.lineTo(12, 600);
  c.stroke();
  c.lineWidth = 54;
  c.beginPath();
  c.moveTo(-26, -150);
  c.lineTo(-40, -480);
  c.moveTo(26, -150);
  c.lineTo(66, -470);
  c.stroke();
  c.fillStyle = AM;
  for (const [x, t] of [
    [-40, -0.08],
    [66, 0.12],
  ]) {
    c.save();
    c.translate(x, -480);
    c.rotate(t);
    c.beginPath();
    c.moveTo(-24, 0);
    c.lineTo(24, 0);
    c.lineTo(70, -290);
    c.lineTo(-70, -290);
    c.fill();
    c.restore();
  }
  c.fillStyle = "#fff";
  c.globalAlpha = 0.7;
  for (const [x, y, r] of [
    [-190, 180, 20],
    [-230, 40, 28],
    [-200, -120, 18],
    [-260, -270, 34],
  ]) {
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
  }
};

/** The ten points and twenty-two paths of the Tree of Life. */
export const tree: Drawing = (c) => {
  const P: [number, number][] = [
    [760, 330],
    [1040, 510],
    [480, 510],
    [1040, 790],
    [480, 790],
    [760, 930],
    [1040, 1110],
    [480, 1110],
    [760, 1250],
    [760, 1540],
  ];
  c.lineWidth = 13;
  c.globalAlpha = 0.6;
  c.beginPath();
  for (const [a, b] of [
    [0, 1],
    [0, 2],
    [0, 5],
    [1, 2],
    [1, 3],
    [1, 5],
    [2, 4],
    [2, 5],
    [3, 4],
    [3, 5],
    [3, 6],
    [4, 5],
    [4, 7],
    [5, 6],
    [5, 7],
    [5, 8],
    [6, 7],
    [6, 8],
    [6, 9],
    [7, 8],
    [7, 9],
    [8, 9],
  ]) {
    c.moveTo(...P[a]);
    c.lineTo(...P[b]);
  }
  c.stroke();
  c.globalAlpha = 1;
  P.forEach(([x, y], i) => {
    c.globalCompositeOperation = "destination-out";
    c.beginPath();
    c.arc(x, y, 92, 0, 7);
    c.fill();
    c.globalCompositeOperation = "source-over";
    c.fillStyle = i === 5 ? AM : "#fff";
    c.beginPath();
    c.arc(x, y, 70, 0, 7);
    c.fill();
  });
};

export const hands: Drawing = (c) => {
  c.globalAlpha = 0.5;
  c.beginPath();
  c.moveTo(40, 1330);
  c.bezierCurveTo(360, 1130, 560, 1200, 760, 1250);
  c.bezierCurveTo(1010, 1310, 1180, 1130, 1480, 1190);
  c.lineTo(1480, 1480);
  c.lineTo(40, 1480);
  c.fill();
  c.globalAlpha = 1;
  for (const s of [-1, 1]) {
    c.save();
    c.translate(760, 0);
    c.scale(s, 1);
    c.lineWidth = 60;
    c.beginPath();
    c.moveTo(560, 420);
    c.quadraticCurveTo(420, 700, 250, 880);
    c.lineWidth = 130;
    c.stroke();
    c.beginPath();
    c.ellipse(190, 960, 130, 96, -0.5, 0, 7);
    c.fill();
    c.lineWidth = 46;
    for (const [x, y, u, v] of [
      [110, 1000, 30, 1130],
      [160, 1030, 100, 1170],
      [220, 1040, 180, 1185],
      [280, 1020, 262, 1160],
    ]) {
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(u, v);
      c.stroke();
    }
    c.beginPath();
    c.moveTo(120, 920);
    c.lineTo(36, 960);
    c.stroke();
    c.restore();
  }
  c.strokeStyle = AM;
  c.lineWidth = 16;
  for (const r of [70, 130]) {
    c.beginPath();
    c.ellipse(760, 1235, r, r * 0.34, 0, 0, 7);
    c.stroke();
  }
};

/** A loop that closes on itself, with one lead travelling around it. */
export const loop: Drawing = (c) => {
  c.lineWidth = 64;
  for (const at of [0, Math.PI]) {
    c.beginPath();
    c.arc(760, 940, 470, at + 0.24, at + Math.PI - 0.24);
    c.stroke();
    // The arrowhead at the end of each half.
    const end = at + Math.PI - 0.2;
    c.save();
    c.translate(760 + 470 * Math.cos(end), 940 + 470 * Math.sin(end));
    c.rotate(end);
    c.beginPath();
    c.moveTo(-130, -30);
    c.lineTo(130, -30);
    c.lineTo(0, 150);
    c.fill();
    c.restore();
  }
  c.globalAlpha = 0.3;
  c.lineWidth = 12;
  c.beginPath();
  c.arc(760, 940, 290, 0, 7);
  c.stroke();
  c.globalAlpha = 1;
  c.fillStyle = AM;
  c.beginPath();
  c.arc(760, 860, 72, 0, 7);
  c.fill();
  c.beginPath();
  c.roundRect(630, 955, 260, 150, [120, 120, 20, 20]);
  c.fill();
};

/** One screen with three jobs on it, the first waiting for a yes. */
export const screen: Drawing = (c) => {
  c.lineWidth = 26;
  c.beginPath();
  c.roundRect(170, 440, 1180, 840, 44);
  c.stroke();
  c.fillRect(690, 1280, 140, 170);
  c.fillRect(530, 1440, 460, 34);
  [580, 800, 1020].forEach((y, i) => {
    c.globalAlpha = i ? 0.5 : 1;
    c.lineWidth = 14;
    c.beginPath();
    c.roundRect(270, y, 980, 160, 24);
    c.stroke();
    c.fillRect(320, y + 48, 380 - i * 60, 24);
    c.globalAlpha = 0.45;
    c.fillRect(320, y + 94, 260 + i * 50, 18);
  });
  c.globalAlpha = 1;
  c.fillStyle = AM;
  c.beginPath();
  c.roundRect(960, 616, 240, 88, 44);
  c.fill();
};

/** Two playing cards and a chip. */
export const cards: Drawing = (c) => {
  const card = (x: number, y: number, turn: number, suit: () => void) => {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    c.globalCompositeOperation = "destination-out";
    c.beginPath();
    c.roundRect(-270, -390, 540, 780, 50);
    c.fill();
    c.globalCompositeOperation = "source-over";
    c.lineWidth = 26;
    c.stroke();
    suit();
    c.restore();
  };
  card(570, 860, -0.2, () => {
    c.beginPath();
    c.moveTo(0, -170);
    c.lineTo(125, 0);
    c.lineTo(0, 170);
    c.lineTo(-125, 0);
    c.fill();
  });
  card(920, 880, 0.14, () => {
    c.beginPath();
    c.moveTo(0, 170);
    c.bezierCurveTo(-240, 10, -170, -170, -70, -150);
    c.quadraticCurveTo(-20, -140, 0, -80);
    c.quadraticCurveTo(20, -140, 70, -150);
    c.bezierCurveTo(170, -170, 240, 10, 0, 170);
    c.fill();
  });
  c.globalCompositeOperation = "destination-out";
  c.beginPath();
  c.arc(700, 1340, 235, 0, 7);
  c.fill();
  c.globalCompositeOperation = "source-over";
  c.strokeStyle = c.fillStyle = AM;
  c.lineWidth = 24;
  for (const r of [205, 120]) {
    c.beginPath();
    c.arc(700, 1340, r, 0, 7);
    c.stroke();
  }
  c.lineWidth = 62;
  for (let i = 0; i < 6; i++) {
    c.beginPath();
    c.arc(700, 1340, 168, (i * Math.PI) / 3, (i * Math.PI) / 3 + 0.42);
    c.stroke();
  }
};

/** A sticky note that only says yes. */
export const note: Drawing = (c) => {
  c.save();
  c.translate(760, 900);
  c.rotate(-0.07);
  c.globalAlpha = 0.34;
  c.beginPath();
  c.moveTo(-470, -470);
  c.lineTo(470, -470);
  c.lineTo(470, 290);
  c.lineTo(290, 470);
  c.lineTo(-470, 470);
  c.fill();
  c.globalAlpha = 1;
  c.beginPath();
  c.moveTo(470, 290);
  c.lineTo(290, 470);
  c.lineTo(290, 290);
  c.fill();
  c.fillRect(-470, -470, 940, 60);
  c.globalCompositeOperation = "destination-out";
  c.lineWidth = 130;
  yes(c);
  c.globalCompositeOperation = "source-over";
  c.strokeStyle = AM;
  c.lineWidth = 62;
  yes(c);
  c.restore();
};

/** The word "yes", drawn by hand. */
function yes(c: CanvasRenderingContext2D) {
  c.beginPath();
  c.moveTo(-330, -150);
  c.lineTo(-225, 40);
  c.moveTo(-120, -150);
  c.lineTo(-300, 190);
  c.moveTo(-60, -10);
  c.lineTo(115, -10);
  c.arc(27, -10, 100, 0, 0.95, true);
  c.moveTo(330, -105);
  c.bezierCurveTo(290, -165, 185, -145, 190, -80);
  c.bezierCurveTo(195, -10, 340, -30, 335, 45);
  c.bezierCurveTo(330, 110, 215, 115, 180, 50);
  c.stroke();
}

/** A magnifying glass over a page, with one line found. */
export const glass: Drawing = (c) => {
  c.lineWidth = 22;
  c.beginPath();
  c.roundRect(250, 330, 840, 1150, 36);
  c.stroke();
  c.globalAlpha = 0.5;
  for (let i = 0; i < 9; i++) c.fillRect(350, 460 + i * 108, i % 3 === 2 ? 420 : 640, 26);
  c.globalAlpha = 1;
  c.globalCompositeOperation = "destination-out";
  c.beginPath();
  c.arc(860, 890, 330, 0, 7);
  c.fill();
  c.globalCompositeOperation = "source-over";
  c.lineWidth = 48;
  c.beginPath();
  c.arc(860, 890, 290, 0, 7);
  c.stroke();
  c.lineWidth = 92;
  c.beginPath();
  c.moveTo(1090, 1120);
  c.lineTo(1320, 1350);
  c.stroke();
  c.fillRect(690, 770, 340, 36);
  c.fillRect(690, 974, 240, 36);
  c.fillStyle = AM;
  c.fillRect(670, 862, 380, 56);
};

/** Forty-six small websites. */
export const websites: Drawing = (c) => {
  for (let i = 0; i < 46; i++) {
    const row = Math.floor(i / 6);
    const x = 100 + (i % 6) * 226 + (row === 7 ? 226 : 0);
    const y = 300 + row * 164;
    c.globalAlpha = 0.95;
    c.lineWidth = 12;
    c.beginPath();
    c.roundRect(x, y, 186, 122, 12);
    c.stroke();
    c.globalAlpha = 0.45;
    c.fillRect(x + 24, y + 34, 138, 12);
    c.fillRect(x + 24, y + 62, 84, 36);
  }
  c.globalAlpha = 1;
};

/** Twelve jobs. The lessons made a difference in two of them. */
export const checks: Drawing = (c) => {
  for (let i = 0; i < 12; i++) {
    const x = 190 + (i % 3) * 400;
    const y = 250 + Math.floor(i / 3) * 340;
    const helped = i === 4 || i === 9;
    c.globalAlpha = helped ? 1 : 0.5;
    c.strokeStyle = helped ? AM : "#fff";
    c.lineWidth = helped ? 30 : 18;
    c.beginPath();
    c.roundRect(x, y, 260, 260, 40);
    c.stroke();
    c.lineWidth = helped ? 44 : 24;
    c.beginPath();
    c.moveTo(x + 66, y + 136);
    c.lineTo(x + 114, y + 186);
    c.lineTo(x + 200, y + 80);
    c.stroke();
  }
};

/** A month on a calendar page, with one day marked. */
export const calendar: Drawing = (c) => {
  c.lineWidth = 24;
  c.beginPath();
  c.roundRect(170, 380, 1180, 1070, 60);
  c.stroke();
  c.beginPath();
  c.roundRect(170, 380, 1180, 210, [60, 60, 0, 0]);
  c.fill();
  for (const x of [450, 1070]) {
    c.globalCompositeOperation = "destination-out";
    c.beginPath();
    c.roundRect(x - 52, 270, 104, 230, 52);
    c.fill();
    c.globalCompositeOperation = "source-over";
    c.beginPath();
    c.roundRect(x - 26, 290, 52, 180, 26);
    c.fill();
  }
  for (let i = 0; i < 20; i++) {
    const marked = i === 12;
    const x = 258 + (i % 5) * 208;
    const y = 672 + Math.floor(i / 5) * 184;
    c.globalAlpha = marked ? 1 : 0.4;
    c.fillStyle = marked ? AM : "#fff";
    c.beginPath();
    c.roundRect(x, y, 172, 140, 22);
    c.fill();
  }
  c.globalAlpha = 1;
};

/** A phone that isn't ringing, with one small light on it. */
export const phone: Drawing = (c) => {
  c.lineWidth = 34;
  c.beginPath();
  c.roundRect(430, 260, 660, 1230, 100);
  c.stroke();
  c.globalAlpha = 0.3;
  c.beginPath();
  c.roundRect(490, 320, 540, 1110, 56);
  c.fill();
  c.globalAlpha = 1;
  c.globalCompositeOperation = "destination-out";
  c.beginPath();
  c.roundRect(640, 350, 240, 64, 32);
  c.fill();
  c.beginPath();
  c.arc(912, 520, 84, 0, 7);
  c.fill();
  c.globalCompositeOperation = "source-over";
  c.beginPath();
  c.roundRect(630, 1364, 260, 22, 11);
  c.fill();
  c.fillStyle = AM;
  c.beginPath();
  c.arc(912, 520, 52, 0, 7);
  c.fill();
};

/** Two people talking. One of them is saying something. */
export const talk: Drawing = (c) => {
  for (const x of [430, 1090]) {
    c.globalAlpha = x === 430 ? 0.95 : 0.55;
    c.beginPath();
    c.arc(x, 930, 130, 0, 7);
    c.fill();
    c.beginPath();
    c.moveTo(x - 250, 1520);
    c.bezierCurveTo(x - 250, 1230, x - 150, 1110, x, 1110);
    c.bezierCurveTo(x + 150, 1110, x + 250, 1230, x + 250, 1520);
    c.fill();
  }
  c.globalAlpha = 1;
  c.fillStyle = AM;
  c.beginPath();
  c.roundRect(480, 290, 640, 370, 110);
  c.fill();
  c.beginPath();
  c.moveTo(580, 620);
  c.lineTo(530, 790);
  c.lineTo(760, 640);
  c.fill();
};

/** A closed door, and the key to it. */
export const key: Drawing = (c) => {
  c.lineWidth = 30;
  c.strokeRect(190, 330, 620, 1150);
  c.globalAlpha = 0.35;
  c.fillRect(236, 376, 528, 1058);
  c.globalAlpha = 1;
  c.beginPath();
  c.arc(690, 930, 34, 0, 7);
  c.fill();
  c.fillStyle = AM;
  c.strokeStyle = AM;
  c.lineWidth = 58;
  c.beginPath();
  c.arc(1130, 620, 130, 0, 7);
  c.stroke();
  c.fillRect(1100, 770, 60, 560);
  c.fillRect(1150, 1100, 130, 56);
  c.fillRect(1150, 1240, 170, 56);
};

/** A martial arts belt, tied. The bar at one end is the light. */
export const belt: Drawing = (c) => {
  const strip = (points: [number, number][]) => {
    c.beginPath();
    points.forEach(([x, y]) => c.lineTo(x, y));
    c.closePath();
    c.fill();
  };
  // Around the waist
  c.globalAlpha = 0.6;
  c.lineWidth = 210;
  c.lineCap = "butt";
  c.beginPath();
  c.moveTo(60, 560);
  c.quadraticCurveTo(760, 760, 1460, 560);
  c.stroke();
  // The two ends
  strip([[640, 700], [820, 760], [500, 1500], [300, 1420]]);
  c.globalAlpha = 0.85;
  strip([[700, 760], [880, 700], [1220, 1420], [1020, 1500]]);
  c.globalAlpha = 1;
  // Clear a gap around the knot, then tie it
  c.globalCompositeOperation = "destination-out";
  strip([[570, 490], [940, 470], [970, 860], [560, 880]]);
  c.globalCompositeOperation = "source-over";
  strip([[606, 526], [906, 508], [934, 826], [594, 844]]);
  c.fillStyle = AM;
  strip([[905, 1206], [1099, 1137], [1165, 1277], [965, 1356]]);
};

/** A house with the light on. */
export const house: Drawing = (c) => {
  c.globalAlpha = 0.7;
  c.fillRect(330, 900, 860, 640);
  c.globalAlpha = 1;
  c.beginPath();
  c.moveTo(760, 420);
  c.lineTo(1330, 900);
  c.lineTo(190, 900);
  c.fill();
  c.fillRect(1010, 500, 100, 240);
  c.globalCompositeOperation = "destination-out";
  c.fillRect(420, 1010, 280, 280);
  c.fillRect(830, 1030, 230, 510);
  c.globalCompositeOperation = "source-over";
  c.lineWidth = 14;
  c.strokeRect(850, 1050, 190, 490);
  c.fillStyle = AM;
  c.fillRect(445, 1035, 105, 105);
  c.fillRect(570, 1035, 105, 105);
  c.fillRect(445, 1160, 105, 105);
  c.fillRect(570, 1160, 105, 105);
  c.fillStyle = "#fff";
  c.globalAlpha = 0.35;
  c.fillRect(90, 1556, 1340, 12);
};

/** A drop of water, and the rings where it lands. */
export const drop: Drawing = (c) => {
  c.beginPath();
  c.moveTo(760, 330);
  c.bezierCurveTo(850, 560, 1060, 760, 1060, 960);
  c.arc(760, 960, 300, 0, Math.PI);
  c.bezierCurveTo(460, 760, 670, 560, 760, 330);
  c.fill();
  c.globalCompositeOperation = "destination-out";
  c.lineWidth = 34;
  c.beginPath();
  c.arc(760, 960, 210, Math.PI * 0.62, Math.PI * 1.02);
  c.stroke();
  c.globalCompositeOperation = "source-over";
  c.lineWidth = 16;
  c.strokeStyle = AM;
  c.beginPath();
  c.ellipse(760, 1500, 260, 46, 0, 0, 7);
  c.stroke();
  c.strokeStyle = "#fff";
  for (const [w, a] of [
    [450, 0.7],
    [650, 0.4],
  ]) {
    c.globalAlpha = a;
    c.beginPath();
    c.ellipse(760, 1500, w, w * 0.18, 0, 0, 7);
    c.stroke();
  }
};

/** Four piles of coins. One of them is the one to look at. */
export const coins: Drawing = (c) => {
  [3, 5, 9, 6].forEach((count, pile) => {
    c.fillStyle = pile === 2 ? AM : "#fff";
    c.globalAlpha = pile === 2 ? 1 : 0.6;
    for (let i = 0; i < count; i++) {
      c.beginPath();
      c.roundRect(140 + pile * 320, 1330 - i * 112, 280, 84, 34);
      c.fill();
    }
  });
  c.globalAlpha = 1;
};

/** Two price tags: a small one, and a big one that is worth more. */
export const tags: Drawing = (c) => {
  for (const { x, y, size, color, alpha } of [
    { x: 370, y: 1130, size: 0.62, color: "#fff", alpha: 0.65 },
    { x: 960, y: 830, size: 1.15, color: AM, alpha: 1 },
  ]) {
    c.save();
    c.translate(x, y);
    c.rotate(0.22);
    c.scale(size, size);
    c.fillStyle = color;
    c.globalAlpha = alpha;
    c.beginPath();
    c.moveTo(-110, -400);
    c.lineTo(110, -400);
    c.lineTo(260, -230);
    c.lineTo(260, 420);
    c.lineTo(-260, 420);
    c.lineTo(-260, -230);
    c.fill();
    c.globalAlpha = 1;
    c.globalCompositeOperation = "destination-out";
    c.beginPath();
    c.arc(0, -230, 62, 0, 7);
    c.fill();
    c.restore();
  }
};

/** A window at night, with the moon in it. */
export const night: Drawing = (c) => {
  c.globalAlpha = 0.22;
  c.fillRect(290, 330, 940, 1080);
  c.globalAlpha = 1;
  c.globalCompositeOperation = "destination-out";
  c.beginPath();
  c.arc(960, 640, 210, 0, 7);
  c.fill();
  c.globalCompositeOperation = "source-over";
  c.fillStyle = AM;
  c.beginPath();
  c.arc(960, 640, 150, 0.35, 4.35);
  c.arc(1035, 585, 135, 3.7, 1, true);
  c.fill();
  c.fillStyle = "#fff";
  c.lineWidth = 34;
  c.strokeRect(290, 330, 940, 1080);
  c.fillRect(746, 330, 28, 1080);
  c.fillRect(290, 900, 940, 28);
  c.fillRect(210, 1420, 1100, 60);
};

/** A hotel where every window is the same, except one. */
export const hotel: Drawing = (c) => {
  c.lineWidth = 28;
  c.strokeRect(290, 270, 940, 1210);
  for (let i = 0; i < 20; i++) {
    const row = Math.floor(i / 4);
    if (row === 4 && (i % 4 === 1 || i % 4 === 2)) continue;
    const special = i === 6;
    c.globalAlpha = special ? 1 : 0.42;
    c.fillStyle = special ? AM : "#fff";
    c.fillRect(370 + (i % 4) * 206, 350 + row * 218, 162, 150);
  }
  c.globalAlpha = 0.9;
  c.fillStyle = "#fff";
  c.fillRect(640, 1230, 240, 236);
  c.globalAlpha = 1;
};

/** A power plug, just out of its socket. */
export const plug: Drawing = (c) => {
  const box = (x: number, y: number, w: number, h: number, r: number) => {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  };
  c.globalAlpha = 0.8;
  box(900, 380, 500, 700, 90);
  c.globalAlpha = 1;
  c.globalCompositeOperation = "destination-out";
  box(1000, 575, 190, 74, 30);
  box(1000, 805, 190, 74, 30);
  c.globalCompositeOperation = "source-over";
  c.lineWidth = 66;
  c.beginPath();
  c.moveTo(270, 910);
  c.bezierCurveTo(-20, 940, 80, 1420, 480, 1360);
  c.bezierCurveTo(850, 1290, 960, 1480, 1440, 1390);
  c.stroke();
  c.save();
  c.translate(470, 860);
  c.rotate(-0.16);
  c.fillStyle = AM;
  box(-230, -190, 350, 380, 80);
  box(100, -135, 200, 68, 20);
  box(100, 67, 200, 68, 20);
  c.restore();
};
