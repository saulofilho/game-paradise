// The shop: the lit sign, the television on the wall, three sections of boxes facing out, and the counter.
import { Pen, canvas, letters, rnd } from "./pen.js";
import { words, INKS, B4 } from "./lettering.js";
import { GAMES, SECTIONS } from "./games.js";

const BH = 112, size = (q) => [q.box.w / 4, q.box.h / 4];   // a box on the shelf is a quarter of its cover; the tallest is 112
const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const SPINES = [["#d8242c", "#ffe04a"], ["#1c48c8", "#ffffff"], ["#141420", "#ff7ab8"], ["#f0f0e8", "#1c48c8"], ["#0c8a4c", "#ffe04a"], ["#f07818", "#141420"], ["#6a2c9c", "#8cf0e0"], ["#2a2a38", "#e8e8f0"]];

// ---- things
function small(img, BW, BH) {   // the cover, averaged four to one, a little crisper than the average
  const W = BW * 4, H = BH * 4, c = canvas(BW, BH), g = c.getContext("2d", { willReadFrequently: true }), big = canvas(W, H), b = big.getContext("2d", { willReadFrequently: true }); b.drawImage(img, 0, 0); const s = b.getImageData(0, 0, W, H).data, im = g.createImageData(BW, BH), d = im.data;
  for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) for (let k = 0; k < 3; k++) { let v = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) v += s[((y * 4 + j) * W + x * 4 + i) * 4 + k]; v /= 16; const q = (y * BW + x) * 4; d[q + k] = Math.max(0, Math.min(255, (v - 118) * 1.16 + 124)); d[q + 3] = 255; }
  g.putImageData(im, 0, 0); return c;
}
function boxed(face, kind) {   // clear plastic over the paper, and an edge that shows how deep it is; a disk has neither
  const { width: w, height: h } = face, p = new Pen(w + 5, h + 2), thin = kind.d < 20; p.r(0, 0, w + 2, h + 2, "#14141e"); if (thin) p.r(w + 2, 2, 1, h, kind.side); else p.r(w + 2, 2, 3, h, kind.side).r(w + 2, 2, 1, h, kind.top); p.put(face, 1, 1).r(1, 1, w, 1, "rgba(255,255,255,.4)").r(1, 1, 1, h, "rgba(255,255,255,.3)"); if (!thin) for (let i = 0; i < 26; i++) p.r(8 + i, 26 - i, 9, 1, "rgba(255,255,255,.10)"); return p.c;
}
function gap(n, w, h) {   // where a rented box was: the card the shop leaves in its place
  const p = new Pen(w + 5, h + 2), k = Math.min(72, w - 2), x = Math.floor((w + 2 - k) / 2), y = h - 78; p.r(x + 3, y + 4, k, 74, "rgba(0,0,0,.28)").r(x, y, k, 74, "#ffe04a").frame(x, y, k, 74, "#141420").r(x, y, k, 18, "#d8242c").text("GAME " + n, x + k / 2, y + 1, "#ffffff", { al: .5 }).text("RENTED", x + k / 2, y + 28, "#141420", { al: .5 }); for (const [j, l] of [[52, k - 18], [60, k - 18], [68, k / 2 - 2]]) p.r(x + 9, y + j, l, 1, "#141420"); return p.c;
}
// share a section's boxes among as few shelves as they fit on, as evenly as they go
function shelve(list, room) {
  const wide = list.map((i) => size(GAMES[i])[0] + 6), pack = (max) => { const out = [[]]; let at = 0; list.forEach((i, n) => { if (at && at + wide[n] > max) { out.push([]); at = 0; } out.at(-1).push(i); at += wide[n]; }); return out; }, n = pack(room).length; let max = Math.max(...wide); while (max < room && pack(max).length > n) max += 2; return pack(Math.min(max, room));
}
function tv() {   // a fourteen inch set on a bracket; the glass is left out and drawn live
  const p = new Pen(96, 84), K = "#1a1a24"; p.r(40, 0, 16, 8, "#50506a").r(44, 0, 3, 8, "#8c8ca8"); p.r(2, 8, 92, 64, K).r(0, 10, 96, 60, K).r(2, 10, 92, 2, "#3c3c50").r(2, 10, 2, 58, "#30303f").r(5, 13, 70, 54, "#0a0a10").r(6, 14, 68, 52, "#24242f"); p.r(78, 13, 15, 54, "#24242f"); p.disc(85, 21, 5, "#0a0a10").disc(85, 21, 4, "#5a5a72").r(85, 17, 1, 4, "#f0f0f8").disc(85, 35, 5, "#0a0a10").disc(85, 35, 4, "#5a5a72").r(82, 35, 4, 1, "#f0f0f8"); for (let y = 44; y < 60; y += 2) p.r(80, y, 11, 1, "#0a0a10"); p.r(83, 62, 3, 3, "#ff3020"); p.r(0, 72, 96, 5, "#50506a").r(0, 72, 96, 1, "#a0a0bc").r(10, 77, 4, 5, "#3c3c50").r(82, 77, 4, 5, "#3c3c50"); return p.c;
}
function jar(rand, c1, c2) { const p = new Pen(34, 46); p.r(8, 2, 18, 5, c1).r(10, 0, 14, 3, c1).r(8, 6, 18, 1, "#00000055").r(3, 8, 28, 36, "#cfe8f0"); p.r(5, 7, 24, 38, "#cfe8f0"); for (let i = 0; i < 90; i++) { const x = 5 + rand() * 21, y = 18 + rand() * 23; p.r(x, y, 4, 3, ["#ff3c5a", "#ffd21c", "#38c05c", "#ff8ac8", c2][Math.floor(rand() * 5)]).r(x, y, 1, 1, "#ffffff"); } p.r(6, 10, 2, 30, "#ffffff"); return p.c; }
function till() { const p = new Pen(74, 54); p.r(4, 38, 66, 16, "#c8c0a8").r(4, 38, 66, 2, "#ece6d0").r(28, 45, 18, 3, "#6a6454").r(10, 16, 54, 22, "#d8d0b8").r(10, 16, 54, 2, "#f4eedc"); for (let y = 0; y < 4; y++) for (let x = 0; x < 7; x++) p.r(14 + x * 6, 21 + y * 4, 4, 3, x === 6 ? "#d8242c" : y === 3 ? "#1c48c8" : "#3c3830"); p.r(26, 2, 40, 14, "#3c3830").r(29, 5, 34, 8, "#08200c"); num(p, "1", 40, 4, "#4cff70"); p.r(47, 12, 2, 2, "#4cff70"); num(p, "50", 51, 4, "#4cff70"); return p.c; }
function machine() {   // the console you could play by the hour
  const p = new Pen(92, 40); p.r(6, 16, 80, 18, "#1c1c26").r(4, 20, 84, 12, "#1c1c26").r(6, 16, 80, 2, "#4c4c60").disc(46, 18, 20, "#282834", .32).disc(46, 18, 17, "#1c1c26", .28).r(32, 2, 28, 15, "#101018").r(34, 4, 24, 9, "#ffb01e").r(34, 9, 24, 4, "#d8242c").r(12, 26, 8, 2, "#ff3020").r(68, 25, 6, 4, "#50506a").r(77, 25, 6, 4, "#50506a").r(10, 34, 72, 3, "#0a0a10"); return p.c;
}
function pad(flip) { const p = new Pen(38, 22); p.r(4, 3, 30, 12, "#1c1c26").r(1, 6, 10, 13, "#1c1c26").r(27, 6, 10, 13, "#1c1c26").r(4, 3, 30, 1, "#4c4c60").r(6, 8, 7, 3, "#707088").r(8, 6, 3, 7, "#707088").r(24, 9, 3, 3, "#d8242c").r(28, 7, 3, 3, "#d8242c").r(32, 5, 2, 3, "#d8242c"); if (!flip) return p.c; const q = new Pen(38, 22); q.g.scale(-1, 1); q.g.drawImage(p.c, -38, 0); return q.c; }
function star(w, h, c, lines, ink = "#141420") {   // fluorescent card cut with scissors, felt pen on top
  const p = new Pen(w + 3, h + 3), cx = w / 2, cy = h / 2, n = 28; for (const [o, k] of [[3, "rgba(0,0,0,.35)"], [0, c]]) { p.g.fillStyle = k; p.g.beginPath(); for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2, r = i % 2 ? .84 : 1; p.g.lineTo(cx + o + Math.cos(t) * cx * r, cy + o + Math.sin(t) * cy * r); } p.g.fill(); } hard(p.g, w + 3, h + 3); const y0 = cy - lines.length * 7 - 4; lines.forEach((l, i) => p.text(l, cx, y0 + i * 14, ink, { al: .5 })); return p.c;
}
function hard(g, w, h) { const im = g.getImageData(0, 0, w, h), d = im.data; for (let i = 3; i < d.length; i += 4) d[i] = d[i] > 128 ? 255 : d[i] > 50 ? 90 : 0; g.putImageData(im, 0, 0); }
function rack(w, h, rand) { const p = new Pen(w, h); for (let x = 0; x < w;) { const t = 11 + Math.floor(rand() * 5), [a, b] = SPINES[Math.floor(rand() * SPINES.length)], y = Math.floor(rand() * 5); p.r(x, y, t, h - y, "#0e0e16").r(x + 1, y + 1, t - 2, h - y - 1, a).r(x + 1, y + 1, 1, h - y, "rgba(255,255,255,.3)").r(x + 2, y + 9, t - 4, 5 + rand() * 9, b); const l = 30 + rand() * 30; for (let i = 0; i < l; i += 5) p.r(x + Math.floor(t / 2) - 2, y + 30 + i, 4, 3, b); p.r(x + 2, h - 14, t - 4, 8, "#f0f0e8"); x += t; } return p.c; }
function sign(w) {   // red letters on a yellow light box
  const h = 58, p = new Pen(w, h); p.r(0, 0, w, h, "#3c3c4c").r(2, 2, w - 4, h - 4, "#ffd21c").r(2, 2, w - 4, 3, "#fff2a0").r(2, h - 9, w - 4, 7, "#d8242c").r(2, h - 11, w - 4, 1, "#ffffff");
  words(p.g, "PARADISE", { x: w / 2 - 2, y: 20, h: 25, lean: .18, gap: .09, middle: true, fit: w - 24, wide: 1.25, fill: ["#ff5a46", "#e8242c", "#c01020"], edge: "#ffffff", rim: "#1c2c9c", e1: 1.6, e2: 3.4 });
  words(p.g, "GAME", { x: w / 2 - 2, y: 6, h: 12, lean: .18, gap: .09, middle: true, fit: w - 90, wide: 1.25, fill: ["#5a8cff", "#2850d8", "#1c2c9c"], edge: "#ffffff", rim: "#1c2c9c", e1: 1, e2: 2 }); const im = p.g.getImageData(0, 0, w, h), d = im.data; for (let i = 0; i < d.length; i++) if (i % 4 < 3) d[i] = Math.round(d[i] / 36.43) * 36.43; p.g.putImageData(im, 0, 0); return p.c;
}
export function plaque(open) { const p = new Pen(66, 34), c = open ? "#0c8a4c" : "#d8242c"; p.line(33, 0, 12, 10, "#a0a0bc").line(33, 0, 54, 10, "#a0a0bc").r(2, 10, 62, 23, "#141420").r(3, 11, 60, 21, c).frame(5, 13, 56, 17, "#ffffff").text(open ? "OPEN" : "CLOSED", 33, 10, "#ffffff", { al: .5 }); return p.c; }

// ---- light in dithered steps: cool tubes by day, one television and the sign by night
function relight(c, map, on) {
  const g = c.getContext("2d", { willReadFrequently: true }), im = g.getImageData(0, 0, c.width, c.height), d = im.data, w = c.width, N = 14, lo = on ? [.42, .44, .58] : [.05, .06, .15], hi = on ? [1.06, 1.07, 1.06] : [.66, .78, 1.1], lut = Array.from({ length: N + 1 }, (_, i) => lo.map((v, k) => v + (hi[k] - v) * i / N));
  for (let n = 0; n < map.length; n++) { const v = map[n]; if (v > 8) continue; const l = lut[Math.max(0, Math.min(N, Math.floor(v * N + (B4[(Math.floor(n / w) & 3) * 4 + (n % w & 3)] + .5) / 16)))], j = n * 4; d[j] *= l[0]; d[j + 1] *= l[1]; d[j + 2] *= l[2]; } g.putImageData(im, 0, 0); return c;
}

export class Shop {
  constructor(el, { onPick, onLight, on = true, out = () => false }) {
    Object.assign(this, { el, on, out, hot: -1, away: -1, up: GAMES.map(() => 0) }); this.c = canvas(1, 1); this.glass = canvas(68, 52); for (const c of [this.c, this.glass]) { c.setAttribute("aria-hidden", "true"); el.append(c); } this.glass.className = "glass";
    const mk = (fn, cls) => { const b = document.createElement("button"); b.type = "button"; b.className = cls; b.onclick = fn; el.append(b); return b; };
    this.btn = GAMES.map((q, i) => { const b = mk(() => onPick(i), "pick"); b.onpointerenter = (e) => e.pointerType === "mouse" && this.point(i); b.onfocus = () => this.point(i); b.onpointerleave = b.onblur = () => this.point(-1); return b; }); this.sign = mk(onLight, "pick");
  }
  async ready() { this.faces = (await Promise.all(GAMES.map((q) => load(`img/box/${q.id}.webp`)))).map((img, i) => boxed(small(img, ...size(GAMES[i])), GAMES[i].box)); this.gaps = GAMES.map((q, i) => gap(String(i + 1).padStart(2, "0"), ...size(q))); this.layout(); }
  point(i) { if (i === this.hot) return; this.hot = i; if (i >= 0) this.onHot?.(i); this.go(); }

  layout() {
    const vw = document.documentElement.clientWidth, dpr = devicePixelRatio || 1; const k = vw < 700 ? Math.max(1, Math.min(2, Math.floor(vw / 212 * dpr) / dpr)) : 2; this.k = k;
    const W = this.W = Math.ceil(vw / k), slim = W < 420, HEAD = slim ? 150 : 104, STRIP = 20, ROW = BH + 12, SH = 14, full = (list) => list.reduce((s, i) => s + size(GAMES[i])[0] + 6, 0), rand = rnd(77);
    const rows = []; for (const s of SECTIONS) shelve(GAMES.map((q, i) => i).filter((i) => GAMES[i].section === s.id), W - 4).forEach((list, r) => rows.push({ s, first: r === 0, list }));
    const shelfW = Math.min(W, Math.max(...rows.map((q) => full(q.list) + (q.list.length - 1) * (slim ? 0 : 8))) + 12), x0 = Math.floor((W - shelfW) / 2); let y = HEAD; for (const r of rows) { if (r.first) { r.strip = y; y += STRIP; } r.top = y; y += slim ? Math.max(...r.list.map((i) => size(GAMES[i])[1])) + 12 : ROW; r.base = y; y += SH; } const desk = y + 62, H = this.H = desk + 78, p = new Pen(W, H); this.pos = [];
    // wall: slotted panels
    p.r(0, 0, W, H, "#dce4ec"); for (let q = HEAD; q < desk; q += 12) p.r(0, q, W, 1, "#f8fcff").r(0, q + 9, W, 2, "#a8b4c4").r(0, q + 11, W, 1, "#c4ceda"); p.r(0, 0, W, HEAD, "#2854b8"); for (let q = 0; q < HEAD; q += 8) p.r(0, q, W, 1, "#3464cc"); p.r(0, HEAD - 6, W, 4, "#ffd21c").r(0, HEAD - 2, W, 2, "#142c78"); p.r(0, 0, W, 9, "#eef4f8").r(0, 9, W, 2, "#8c98ac");
    const lampsAt = []; for (let x = slim ? W / 2 - 60 : 30; x < W - 40; x += 190) { p.r(x, 4, 120, 6, "#b4c0d0").r(x + 3, 8, 114, 3, "#ffffff"); lampsAt.push(x + 60); }
    // header
    const sw = slim ? Math.min(W - 12, 240) : 250, SG = sign(sw), sx = Math.floor((W - sw) / 2), sy = slim ? 16 : 22; p.r(sx + 20, 9, 2, sy - 9, "#8c98ac").r(sx + sw - 22, 9, 2, sy - 9, "#8c98ac").put(SG, sx, sy); this.signAt = { x: sx, y: sy, w: sw, h: 58 };
    const T = tv(), tx = slim ? W - 104 : Math.min(W - 104, sx + sw + Math.max(12, (W - sx - sw - 96) / 3)), ty = slim ? 74 : 12; p.put(T, tx, ty); this.tvAt = { x: tx + 6, y: ty + 14, w: 68, h: 52 };
    const PL = plaque(this.on), px = slim ? 6 : Math.max(8, Math.round(sx / 2 - 33 - (sx > 190 ? 44 : 0))), py = slim ? 84 : 34; p.put(PL, px, py); this.plaqueAt = { x: px, y: py, w: 66, h: 34 }; if (!slim && sx > 190) p.put(star(92, 62, "#ff5ac0", ["$1.50", "A NIGHT"]), sx - 98, 26); else if (slim && W > 236) p.put(star(76, 58, "#ff5ac0", ["$1.50", "A NIGHT"]), 71, 81);
    // sections
    for (const [ri, r] of rows.entries()) {
      if (r.first) { const t = letters(r.s.name, "#ffffff"); p.r(0, r.strip + 2, W, 15, r.s.ink).r(0, r.strip + 2, W, 1, "rgba(255,255,255,.45)").r(0, r.strip + 16, W, 1, "rgba(0,0,0,.4)").r(0, r.strip + 17, W, 3, "rgba(0,0,0,.18)").put(t, x0 + 6, r.strip - 2); }
      for (const [a, b] of [[0, x0 - 6], [x0 + shelfW + 6, W]]) if (b - a > 14) { p.put(rack(b - a, 104, rand), a, r.base - 104); p.r(a ? a - 4 : b, r.top - 2, 4, ROW + 2, "#707c90").r(a ? a - 4 : b, r.top - 2, 1, ROW + 2, "#e8f0f8"); }
      const gaps = r.list.length + 1, air = Math.max(0, Math.min(slim ? 10 : 16, Math.floor((shelfW - full(r.list)) / gaps))); let bx = x0 + Math.floor((shelfW - full(r.list) - air * (gaps - 2)) / 2);
      for (const i of r.list) { const [bw, bh] = size(GAMES[i]), yy = r.base - bh - 2; this.pos[i] = { x: bx, y: yy, w: bw + 2, h: bh + 2 }; p.r(bx + 5, yy + 6, bw + 4, bh - 4, "rgba(20,30,60,.30)"); bx += bw + 6 + air; }
      p.r(0, r.base, W, SH, "#1c3c94").r(0, r.base, W, 2, "#8cb0ff").r(0, r.base + SH - 2, W, 2, "#0c1c50").r(0, r.base + SH, W, 4, "rgba(10,20,60,.35)");
      r.list.forEach((i) => { const q = this.pos[i], x = q.x + Math.floor(q.w / 2) - 14; p.r(x, r.base, 28, 13, "#ffe04a").r(x, r.base + 12, 28, 1, "#a88c10"); num(p, String(i + 1).padStart(2, "0"), x + 8, r.base + 1); });
    }
    // the counter
    const things = [[machine(), 0], [pad(), 14], [pad(true), 6], [till(), 0], [jar(rand, "#d8242c", "#ff8a1c"), 0], [jar(rand, "#1c48c8", "#8c5cff"), 0]], fit = [], room = slim ? W - 16 : W - 280; let total = 0; for (const t of slim ? [things[4], things[0], things[3]] : things) { if (total + t[0].width + 10 > room) continue; fit.push(t); total += t[0].width; } const space = Math.min(40, (room - total) / (fit.length + 1)); let x = (W - total - space * (fit.length - 1)) / 2;
    if (!slim) { p.put(star(122, 56, "#c8ff3c", ["FREE GAMES", "TOMORROW"]), 10, desk - 62); p.put(star(134, 56, "#ff8a1c", ["DO NOT BLOW", "ON THE GAMES"]), W - 146, desk - 62); }
    p.r(0, desk - 3, W, 3, "rgba(20,30,60,.25)"); for (const [c, up] of fit) { p.r(x + 3, desk + 6 - up * 0, c.width, 3, "rgba(20,10,10,.3)").put(c, x, desk + 7 - c.height); x += c.width + space; }
    p.r(0, desk + 7, W, 3, "#fff4e0"); for (let i = 0; i < W; i++) p.r(i, desk + 10, 1, 5, rand() > .5 ? "#c88c50" : "#b87c44"); p.r(0, desk + 15, W, 2, "#5c3418"); for (let q = 0; q < W; q += 24) p.r(q, desk + 17, 23, 34, "#d8242c").r(q, desk + 17, 1, 34, "#f05a50").r(q + 23, desk + 17, 1, 34, "#7c1018"); p.r(0, desk + 17, W, 3, "rgba(0,0,0,.35)").r(0, desk + 30, W, 6, "#ffd21c");
    for (let j = 0; j < 27; j++) { const z = 1 / (.62 + j * .02), row = Math.floor(z * 9); for (let i = 0; i < W; i++) p.r(i, desk + 51 + j, 1, 1, (Math.floor((i - W / 2) * z / 26 + 200) + row) & 1 ? "#20202c" : "#e8ecf0"); } p.r(0, desk + 51, W, 3, "rgba(0,0,0,.4)");
    this.flat = p.c; this.rows = rows; this.lampsAt = lampsAt; this.deskY = desk; this.x0 = x0; this.shelfW = shelfW;
    this.c.width = W; this.c.height = H; this.c.style.cssText = `width:${W * k}px;height:${H * k}px`; this.el.style.height = Math.floor(H * k) + "px"; const place = (b, q) => (b.style.cssText = `left:${q.x * k}px;top:${q.y * k}px;width:${q.w * k}px;height:${q.h * k}px`); this.btn.forEach((b, i) => place(b, this.pos[i])); place(this.sign, this.plaqueAt); place(this.glass, this.tvAt);
    this.light(this.on);
  }
  shade() { const { W, H, on, tvAt: t, signAt: s } = this, m = new Float32Array(W * H); for (let y = 0; y < H; y++) { const r = this.rows.find((q) => y < q.base + 14); for (let x = 0; x < W; x++) { let v; if (on) { v = .93 - y / H * .10; if (r && y > r.top - 2) v -= .16 * Math.exp(-(y - r.top + 2) / 9); const e = Math.max(0, Math.abs(x - W / 2) / (W / 2) - .72); v -= e * .55; let l = 0; if (y < 120) for (const q of this.lampsAt) l = Math.max(l, .22 / (1 + ((x - q) / 60) ** 2 + (y / 50) ** 2)); v += l; } else { const a = (x - t.x - 34) / 150, b = (y - t.y - 26) / 170, c = (x - s.x - s.w / 2) / 190, d = (y - s.y - 40) / 120; v = .1 + .62 / (1 + a * a + b * b) + .46 / (1 + c * c * 1.4 + d * d); } if (x >= s.x && x < s.x + s.w && y >= s.y && y < s.y + s.h) v = 9; m[y * W + x] = v; } } return m; }
  light(on) {
    this.on = on; const map = this.shade(), copy = (c) => { const o = canvas(c.width, c.height); o.getContext("2d", { willReadFrequently: true }).drawImage(c, 0, 0); return o; }; const base = new Pen(this.W, this.H).put(this.flat, 0, 0).put(plaque(on), this.plaqueAt.x, this.plaqueAt.y).c; this.base = relight(base, map, on);
    const part = (c, q, plus) => { const o = copy(c), m = new Float32Array(o.width * o.height); for (let y = 0; y < o.height; y++) for (let x = 0; x < o.width; x++) m[y * o.width + x] = Math.min(1, (map[Math.min(this.H - 1, q.y + y) * this.W + Math.min(this.W - 1, q.x + x)] ?? .5) + plus); return relight(o, m, on); };
    this.lit = this.faces.map((c, i) => [part(c, this.pos[i], on ? .1 : 0), part(c, this.pos[i], on ? .3 : .55)]); this.cards = this.gaps.map((c, i) => part(c, this.pos[i], 0)); this.draw();
  }
  draw() { const g = this.c.getContext("2d"); g.drawImage(this.base, 0, 0); GAMES.forEach((_, i) => { const q = this.pos[i]; if (i === this.away || this.out(i)) { if (i !== this.away) g.drawImage(this.cards[i], q.x, q.y); if (i === this.away || i !== this.hot) return; } const u = Math.round(this.up[i]); g.drawImage(this.lit[i][u > 2 ? 1 : 0], q.x, q.y - u); }); }
  go() { if (this.raf || !this.lit) return; const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, step = () => { let more = false; this.up = this.up.map((u, i) => { const t = i === this.hot ? 7 : 0; if (calm || Math.abs(t - u) < .4) return t; more = true; return u + (t - u) * .35; }); this.draw(); this.raf = more ? requestAnimationFrame(step) : 0; }; this.raf = requestAnimationFrame(step); }
  take(i) { this.away = i; this.hot = -1; this.up.fill(0); this.draw(); }
  rect(i) { const q = this.pos[i], o = this.c.getBoundingClientRect(), k = this.k; return { left: o.left + q.x * k, top: o.top + q.y * k, width: q.w * k, height: q.h * k }; }
}
const BITS = ["111101101101111", "010110010010111", "111001111100111", "111001111001111", "101101111001001", "111100111001111", "111100111101111", "111001001001001", "111101111101111", "111101111001111"];
function num(p, s, x, y, c0 = "#141420") { [...s].forEach((c, n) => [...BITS[c]].forEach((b, i) => b === "1" && p.r(x + n * 7 + (i % 3) * 2, y + Math.floor(i / 3) * 2, 2, 2, c0))); }
