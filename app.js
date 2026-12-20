// ---------- change these ----------
const MESSAGE = "Happy birthday, Chisato Ai, I love you, the love of my life, Watashi no Ai.";

// Chisato's colors
const CHISATO = {
  H: "#17121d", // hair
  h: "#3b3149", // hair shine
  S: "#f7d9c6", // skin
  s: "#e4b8a3", // skin shade
  c: "#2d1f1b", // brows
  E: "#2b1a12", // eyes (brown)
  B: "#f29aa6", // blush
  M: "#c75a6a", // lips
  D: "#aeaba6", // grey sweater
  d: "#8b8883", // sweater shade
  K: "#23223a", // skirt
  T: "#4d3c48", // sheer tights
  O: "#141218", // knee socks
  F: "#3a2a36"  // shoes
};
const GLASSES = "#b39c80";
// -----------------------------------

const GIRL = [
  ".....HHHHHHH......",
  "...HHHHHHHHHHH....",
  "..HHHHhhHHHHHHH...",
  ".HHHHhhHHHHHHHHHH.",
  ".HHHHHHHHHHHHHHHH.",
  ".HHHSSSSHSSSSSHHH.",
  "HHHSSSSSSSSSSSSHHH",
  "HHSSSccSSSSccSSSHH",
  "HHSSSSSSSSSSSSSSHH",
  "HHSSSEESSSSEESSSHH",
  "HHSSSEESSSSEESSSHH",
  "HHSSSSSSSSSSSSSSHH",
  "HHSBBSSSMMSSSBBSHH",
  "HHHSSSSSSSSSSSSHHH",
  "HHHHHsSSSSSSsHHHHH",
  "HHHHHHHSSSSHHHHHHH",
  "HHHddDDDDDDDDddHHH",
  "HHDDDDDDDDDDDDDDHH",
  "HHDDDDDDDDDDDDDDHH",
  "HDDDDDDDDDDDDDDDDH",
  "HDDdDDDDDDDDDDdDDH",
  "HDDdDDDDDDDDDDdDDH",
  ".DDdDDDDDDDDDDdDD.",
  ".DDdDDDDDDDDDDdDD.",
  ".SS.dDDDDDDDDd.SS.",
  "....KKKKKKKKKK....",
  "...KKKKKKKKKKKK...",
  "...KKKKKKKKKKKK...",
  ".....TT....TT.....",
  ".....TT....TT.....",
  ".....OO....OO.....",
  ".....OO....OO.....",
  ".....OO....OO.....",
  "....FFF....FFF....",
  "....FFF....FFF...."
];

const P = {
  ink: "#1d1426", wall: "#3b2357", stripe: "#432863", trim: "#5b3a7a",
  floor: "#2a1838", floorLine: "#33204a", night: "#120b24", frame: "#7e4a35", frameDark: "#4a2b25",
  moon: "#fff1e8", star: "#ffec27", cream: "#fff1e8", creamShade: "#e8d2c7",
  pink: "#ff77a8", pinkDark: "#d9578a", red: "#ff004d", yellow: "#ffec27", orange: "#ffa300",
  blue: "#29adff", green: "#00e436", lilac: "#c29bff", wood: "#7e4a35", plate: "#c2c3c7", wick: "#2a1d1d"
};

const W = 128, H = 160;
const cv = document.getElementById("scene");
const g = cv.getContext("2d");
const fx = document.getElementById("fx");
const f = fx.getContext("2d");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function px(x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function sprite(rows, map, x, y, s) {
  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    for (let i = 0; i < row.length; i++) {
      const k = row[i];
      if (k !== ".") px(x + i * s, y + r * s, s, s, map[k]);
    }
  }
}
function line(x0, y0, x1, y1, c) {
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  let e = dx + dy;
  for (;;) {
    px(x0, y0, 1, 1, c);
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * e;
    if (e2 >= dy) { e += dy; x0 += sx; }
    if (e2 <= dx) { e += dx; y0 += sy; }
  }
}

// ---- candles ----
const CANDLE_X = [66, 74, 82, 90, 98];
const CANDLE_C = [P.green, P.blue, P.yellow, P.pink, P.lilac];
const lit = [true, true, true, true, true];
const flick = CANDLE_X.map(() => ({ f: 0, next: 0 }));
const FLAME = [
  ["..O.", ".OO.", ".OY.", "OYYO", "OYWO", "OYWO", ".OO."],
  [".O..", ".OO.", ".YO.", "OYYO", "OWYO", "OWYO", ".OO."],
  ["....", "..O.", ".OO.", "OYYO", "OYWO", "OYWO", ".OO."]
];
const FLAME_MAP = { O: P.orange, Y: P.yellow, W: "#fff7c2" };
let smoke = [];
let allOutAt = 0;

function candleAt(x, y) {
  for (let i = 0; i < 5; i++) {
    const cx = CANDLE_X[i];
    if (x >= cx - 1 && x < cx + 5 && y >= 64 && y < 85) return i;
  }
  return -1;
}
function onCakeMiddle(x, y) { return x >= 66 && x < 103 && y >= 86 && y < 115; }

// ---- scene drawing ----
const STARS = [[13, 25], [19, 31], [14, 43], [32, 46], [21, 48], [34, 39]];
const FLAG_C = [P.pink, P.yellow, P.blue, P.green];
const DRIPS = [3, 5, 2, 4, 6, 2, 3, 5, 2, 4, 3, 6];
const BALLOONS = [
  { x: 106, y: 24, c: P.pink, d: P.pinkDark },
  { x: 117, y: 32, c: P.yellow, d: P.orange },
  { x: 99, y: 38, c: P.blue, d: "#1d7fc2" }
];

function room(t) {
  px(0, 0, W, 136, P.wall);
  for (let x = 6; x < W; x += 12) px(x, 0, 2, 134, P.stripe);
  px(0, 132, W, 4, P.trim);
  px(0, 136, W, 24, P.floor);
  for (let y = 141; y < H; y += 6) px(0, y, W, 1, P.floorLine);

  // window
  px(8, 20, 32, 34, P.frame);
  px(10, 22, 28, 30, P.night);
  STARS.forEach(([x, y], i) => {
    if (reduce || Math.sin(t / 500 + i * 1.7) > -0.3) px(x, y, 1, 1, P.star);
  });
  px(28, 25, 5, 7, P.moon); px(27, 26, 1, 5, P.moon); px(30, 25, 3, 5, P.night); px(29, 26, 1, 3, P.night);
  px(23, 22, 2, 30, P.frame); px(10, 36, 28, 2, P.frame);
  px(6, 54, 36, 3, P.frameDark);

  // bunting
  const yAt = x => 4 + Math.round(4 * Math.sin(Math.PI * x / 64));
  for (let x = 0; x < W; x++) px(x, yAt(x), 1, 1, P.cream);
  const widths = [7, 7, 5, 5, 3, 1];
  for (let i = 0; i < 13; i++) {
    const fxp = 2 + i * 10, fy = yAt(fxp + 3) + 1;
    widths.forEach((w, r) => px(fxp + (7 - w) / 2, fy + r, w, 1, FLAG_C[i % 4]));
  }

  // balloons
  BALLOONS.forEach((b, i) => {
    const y = b.y + (reduce ? 0 : Math.round(Math.sin(t / 700 + i * 2)));
    line(b.x, y + 7, 108, 70, P.cream);
    for (let dy = -6; dy <= 6; dy++) for (let dx = -5; dx <= 5; dx++) {
      if ((dx / 5.5) ** 2 + (dy / 6.6) ** 2 <= 1) px(b.x + dx, y + dy, 1, 1, dx > 2 || dy > 4 ? b.d : b.c);
    }
    px(b.x - 3, y - 3, 1, 2, P.cream);
    px(b.x, y + 7, 1, 1, b.d);
  });
}

function table() {
  px(42, 140, 84, 2, P.ink);
  px(46, 126, 3, 14, P.wood); px(117, 126, 3, 14, P.wood);
  px(40, 118, 87, 8, P.cream);
  for (let x = 40; x < 127; x += 4) px(x + 1, 125, 2, 2, P.pink);
  px(40, 118, 87, 1, P.creamShade);
}

function cake(t) {
  px(50, 116, 68, 2, P.plate); px(52, 118, 64, 1, "#83769c");
  // bottom tier
  px(54, 98, 60, 18, P.pink);
  px(108, 98, 6, 18, P.pinkDark);
  px(54, 115, 60, 1, P.pinkDark);
  px(54, 98, 60, 3, P.cream);
  for (let i = 0; i < 12; i++) px(55 + i * 5, 101, 2, DRIPS[i] % 4 + 1, P.cream);
  for (let x = 57; x < 112; x += 6) px(x, 112, 2, 1, P.cream);
  // heart (pulses)
  const big = reduce || Math.floor(t / 450) % 2 === 0;
  const HEART = [".RR.RR.", "RRRRRRR", "RRRRRRR", ".RRRRR.", "..RRR..", "...R..."];
  if (big) { px(80, 102, 9, 8, P.cream); px(81, 101, 7, 10, P.cream); }
  sprite(HEART, { R: P.red }, 81, 103, 1);
  px(82, 104, 1, 1, "#ffccdd");
  // top tier
  px(64, 84, 40, 14, P.cream);
  px(99, 84, 5, 14, P.creamShade);
  px(64, 84, 40, 2, P.pink);
  for (let i = 0; i < 8; i++) px(65 + i * 5, 86, 2, DRIPS[i + 3] % 3 + 1, P.pink);
  for (let x = 67; x < 102; x += 5) px(x, 94, 1, 1, P.red);
  // candles
  CANDLE_X.forEach((cx, i) => {
    for (let r = 0; r < 10; r++) px(cx, 74 + r, 4, 1, (r + i) % 3 === 0 ? P.cream : CANDLE_C[i]);
    px(cx + 3, 74, 1, 10, "rgba(0,0,0,.18)");
    px(cx + 1, 72, 2, 2, P.wick);
  });
}

function girl(t) {
  const out = lit.filter(v => !v).length === 5;
  let hop = 0;
  if (out && t - allOutAt < 1600 && !reduce) hop = Math.round(Math.abs(Math.sin((t - allOutAt) / 160)) * 3);
  else if (!reduce) hop = Math.floor(t / 600) % 2;
  const x = 2, y = 88 - hop * 2;
  const blink = !reduce && t % 3600 < 140;
  const rows = blink ? GIRL.map((r, i) => i === 9 ? r.replace(/E/g, "S") : r) : GIRL;
  sprite(rows, CHISATO, x, y, 2);
  if (!blink) { px(x + 12, y + 18, 2, 2, "#fff"); px(x + 24, y + 18, 2, 2, "#fff"); }
  // round wire glasses
  const s = 2, gp = (c, r) => px(x + c * s, y + r * s, s, s, GLASSES);
  [[5, 8], [6, 8], [4, 9], [7, 9], [4, 10], [7, 10], [5, 11], [6, 11],
   [11, 8], [12, 8], [10, 9], [13, 9], [10, 10], [13, 10], [11, 11], [12, 11],
   [8, 9], [9, 9]].forEach(([c, r]) => gp(c, r));
  // little party hat
  const HAT = ["...Y...", "..PPP..", "..PYP..", ".PPPPP.", ".PYPYP.", "PPPPPPP"];
  sprite(HAT, { P: P.pink, Y: P.yellow }, x + 20, y - 10, 1);
}

function flames(t) {
  const out = lit.filter(v => !v).length;
  if (out) { g.fillStyle = `rgba(10,4,20,${0.07 * out})`; g.fillRect(0, 0, W, H); }
  CANDLE_X.forEach((cx, i) => {
    if (!lit[i]) return;
    const fl = flick[i];
    if (!reduce && t > fl.next) { fl.f = Math.floor(Math.random() * 3); fl.next = t + 90 + Math.random() * 160; }
    g.globalAlpha = 0.16; px(cx - 3, 62, 10, 13, P.yellow);
    g.globalAlpha = 0.1; px(cx - 5, 60, 14, 17, P.yellow);
    g.globalAlpha = 1;
    sprite(FLAME[fl.f], FLAME_MAP, cx, 65, 1);
  });
  smoke = smoke.filter(p => p.life > 0);
  smoke.forEach(p => {
    p.y -= 0.35; p.x += Math.sin(p.y / 3) * 0.25; p.life -= 1;
    g.globalAlpha = Math.min(1, p.life / 40);
    px(Math.round(p.x), Math.round(p.y), p.s, p.s, "#c2c3c7");
  });
  g.globalAlpha = 1;
}

function draw(t) {
  room(t);
  table();
  cake(t);
  girl(t);
  flames(t);
}

// ---- confetti (whole page) ----
let parts = [];
const CONF_C = [P.pink, P.yellow, P.blue, P.green, P.red, P.lilac, P.cream, P.orange];
function sizeFx() {
  const d = Math.min(devicePixelRatio || 1, 2);
  fx.width = Math.round(innerWidth * d);
  fx.height = Math.round(innerHeight * d);
  f.setTransform(d, 0, 0, d, 0, 0);
}
sizeFx();
addEventListener("resize", sizeFx);

function burst(x, y, n = 36) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = 2 + Math.random() * 5;
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, s: Math.random() < 0.5 ? 6 : 8,
      c: CONF_C[(Math.random() * CONF_C.length) | 0], life: 90 + Math.random() * 50 });
  }
  if (parts.length > 500) parts = parts.slice(-500);
}
function drawFx() {
  f.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(p => p.life > 0 && p.y < innerHeight + 20);
  parts.forEach(p => {
    p.vy += 0.18; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.life--;
    f.fillStyle = p.c;
    const s = p.life % 16 < 8 ? p.s : p.s / 2; // pixel "flip"
    f.fillRect(Math.round(p.x / 2) * 2, Math.round(p.y / 2) * 2, p.s, s);
  });
}

function loop(t) {
  draw(t);
  drawFx();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// ---- interactions ----
const wish = document.getElementById("wish");
const relight = document.getElementById("relight");
const gift = document.getElementById("gift");
const msg = document.getElementById("msg");
const closeBtn = document.getElementById("close");

function blow(i) {
  if (!lit[i]) return;
  lit[i] = false;
  const cx = CANDLE_X[i];
  for (let k = 0; k < 7; k++) smoke.push({ x: cx + 1 + Math.random() * 2, y: 70 - k * 2, s: k % 2 ? 1 : 2, life: 50 + k * 6 });
  relight.hidden = false;
  if (lit.every(v => !v)) {
    allOutAt = performance.now();
    wish.hidden = false;
    const r = cv.getBoundingClientRect();
    burst(r.left + r.width * 0.65, r.top + r.height * 0.45, 70);
  }
}

relight.addEventListener("click", () => {
  lit.fill(true);
  relight.hidden = true;
  wish.hidden = true;
});

let typing = 0;
function openGift() {
  gift.hidden = false;
  msg.textContent = "";
  msg.classList.remove("done");
  let i = 0;
  clearInterval(typing);
  typing = setInterval(() => {
    i++;
    msg.textContent = MESSAGE.slice(0, i);
    if (i >= MESSAGE.length) { clearInterval(typing); msg.classList.add("done"); }
  }, reduce ? 1 : 45);
  burst(innerWidth / 2, innerHeight * 0.3, 60);
  closeBtn.focus({ preventScroll: true });
}
msg.addEventListener("click", () => {
  clearInterval(typing);
  msg.textContent = MESSAGE;
  msg.classList.add("done");
});
closeBtn.addEventListener("click", () => { gift.hidden = true; clearInterval(typing); });
addEventListener("keydown", e => { if (e.key === "Escape" && !gift.hidden) closeBtn.click(); });

document.addEventListener("pointerdown", e => {
  if (!gift.hidden) return;
  if (e.target.closest("button")) return;
  if (e.target === cv) {
    const r = cv.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * W;
    const y = (e.clientY - r.top) / r.height * H;
    const i = candleAt(x, y);
    if (i >= 0) { blow(i); return; }
    if (onCakeMiddle(x, y)) { openGift(); return; }
  }
  burst(e.clientX, e.clientY);
});
