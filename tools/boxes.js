// The seven kinds of box: front, spine and back of each. The painting comes from covers.js; this file prints the cardboard, the plastic and the labels around it.
import { words, INKS } from "../js/lettering.js"; import { GAMES } from "../js/games.js"; import { FORMATS } from "../js/formats.js";
import { COVERS, W, H, cv, img, develop, paint, poly, text, tiny, badge, seal, plate, dice } from "./covers.js";
const { floor, round, PI, min, max, hypot } = Math, TAU = PI * 2;
const rect = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, big = (c) => c.title[1] ?? c.title[0], first = (c) => (c.title[1] ? c.title[0] : null), whole = (c) => c.title.join(c.title[1]?.[0] === "." ? "" : " ");
const RAIN = ["#e02424", "#f08a1c", "#ffdb24", "#3cb43c", "#2c6cdc"];
const wide = (s, o) => { const [, q] = cv(4, 4); return words(q, s, { fill: ["#000", "#000"], edge: "#000", e1: 1, ...o, x: 0, y: 0 }); };
// each letter in its own colour, on one thick shadow
function toys(g, s, { x, y, h, fit, inks }) { const o = { h, lean: .06, gap: .1, wide: 1.1 }; let k = min(1, fit / wide(s, o)); o.wide *= k; x -= wide(s, o) / 2; for (const pass of [0, 1]) { let at = x; for (const [i, c] of [...s].entries()) { if (c === " ") { at += .42 * h * o.wide; continue; } at = words(g, c, { ...o, x: at, y: y + (i % 2 ? 2 : -2), fill: pass ? inks[i % inks.length] : ["#10082c", "#10082c"], edge: pass ? "#ffffff" : "#10082c", rim: pass ? null : "#10082c", e1: pass ? 2 : 6, e2: 6 }); } } }
const TOY = [["#ffb4a0", "#ec2c24", "#a01020"], ["#fff6a0", "#ffc81c", "#e07c10"], ["#c0ffa8", "#38bc3c", "#107444"], ["#a8e0ff", "#2c7cec", "#1c3cac"]];

// ---- the makers' marks, all invented
const four = (g, x, y, r) => { for (const [a, b, c] of [[0, -1, "#4070e8"], [1, 0, "#e03030"], [0, 1, "#ffd21c"], [-1, 0, "#30b050"]]) { g.fillStyle = c; for (let j = -r; j <= r; j++) { const w = floor(Math.sqrt(r * r - j * j)); g.fillRect(x + a * (r + 2) - w, y + b * (r + 2) + j, w * 2 + 1, 1); } } };
const cube = (g, x, y, s) => { const h = s * .5; poly(g, [[x, y - s], [x + s * .87, y - h], [x, y], [x - s * .87, y - h]], "#ffd21c"); poly(g, [[x - s * .87, y - h], [x, y], [x, y + s], [x - s * .87, y + h]], "#2c6cdc"); poly(g, [[x + s * .87, y - h], [x, y], [x, y + s], [x + s * .87, y + h]], "#30a848"); g.fillStyle = "#e02c2c"; poly(g, [[x, y - s * .45], [x + s * .4, y - s * .22], [x, y], [x - s * .4, y - s * .22]], "#e02c2c"); };
const tower = (g, x, y, k, c) => { for (const [i, w] of [1, 3, 5, 7].entries()) rect(g, x - w * k / 2, y + i * (k + 1), w * k, k, c); };
const silver = (g, x, y, r) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = hypot(i, j); if (d > r || d < r * .22) continue; const t = Math.abs(((Math.atan2(j, i) / PI * 3) % 1 + 1) % 1); g.fillStyle = d < r * .36 ? "#8c929c" : t < .2 ? "#ffffff" : t < .4 ? "#c8e8ff" : t < .55 ? "#e8c8f8" : "#b8bcc8"; g.fillRect(x + i, y + j, 1, 1); } };
const rainbow = (g, x, y, w, k) => RAIN.forEach((c, i) => rect(g, x, y + i * k, w, k, c));

const FRONT = {
  async drive(c) {
    const [a, g] = cv(W, H); if (c.own) { g.drawImage(await img(c.own), 0, 0, W, H); return a; } await paint(c, g, { w: W, h: H }); develop(g, W, H); plate(g);
    const t2 = c.title[1], dark = c.dark ?? "#460620"; if (t2) words(g, c.title[0], { x: 168, y: 323, h: 23, middle: true, k: .92, fit: 190, fill: INKS[c.ink1 ?? "ice"], edge: "#0a1046", rim: "#0a1046", e1: 1.6, e2: 2.2 });
    words(g, big(c), { x: 177, y: t2 ? 352 : 332, h: t2 ? 54 : 72, middle: true, wide: 1.12, lean: .22, gap: .08, fit: 254, fill: INKS[c.ink ?? "gold"], edge: dark, rim: "#ffffff", e1: 3, e2: 4.2 });
    develop(g, W, H); badge(g, 160, 15, 126, c.tag); seal(g, 290, 340); text(g, c.line ?? "16-BIT PIXEL ART", 160, 419, "#fff", 1);
    const [n, ...w] = c.note; text(g, n, 19, 354, "#ffdb24", 1, 2); w.forEach((s, i) => tiny(g, s, 19, 372 + i * 7, "#ffdb24", 1)); tiny(g, c.small, 160, 432, "#b6b6b6", 1); return a;
  },
  async super(c) {   // lying down, black band underneath, four round buttons
    const [a, g] = cv(448, 320); await paint(c, g, { x: 0, y: 0, w: 448, h: 266, up: c.up ?? 30 });
    if (first(c)) words(g, first(c), { x: 224, y: 164, h: 28, middle: true, lean: .1, fit: 300, fill: INKS[c.ink1 ?? "ice"], edge: "#0a1046", rim: "#ffffff", e1: 3, e2: 4.4 }); words(g, big(c), { x: 226, y: first(c) ? 196 : 180, h: 58, middle: true, lean: .1, wide: 1.2, gap: .08, fit: 400, fill: INKS[c.ink ?? "gold"], edge: c.dark ?? "#460620", rim: "#ffffff", e1: 3.4, e2: 5 }); develop(g, 448, 320);
    rect(g, 0, 266, 448, 54, "#101014"); for (let y = 270; y < 320; y += 4) rect(g, 0, y, 448, 1, "#24242c"); rect(g, 0, 266, 448, 2, "#c8c8d4"); rect(g, 0, 268, 448, 3, "#8c1c2c"); rect(g, 12, 278, 178, 34, "#101014"); four(g, 32, 294, 5); text(g, "SUPER PIXEL", 52, 282, "#ffffff", 0, 2); tiny(g, "ENTERTAINMENT FOR THE WHOLE STREET", 52, 304, "#b6b6b6");
    rect(g, 216, 278, 170, 34, "#101014"); text(g, c.tag, 220, 281, "#ffdb24"); tiny(g, c.note.join(" "), 220, 293, "#ffffff"); tiny(g, c.small.slice(0, 41), 220, 303, "#8c8c9c"); seal(g, 418, 295); return a;
  },
  async sixty(c) {   // a red wave down the right side, a cube, toy letters
    const [a, g] = cv(448, 320), edge = (y) => 366 + round(Math.sin(y / 320 * PI) * -16); await paint(c, g, { x: 0, y: 0, w: 448, h: 320, mid: 180, up: c.up ?? 0 });
    toys(g, first(c) ?? "", { x: 180, y: 206, h: 34, fit: 220, inks: TOY }); toys(g, big(c), { x: 180, y: 250, h: 50, fit: 316, inks: [...TOY.slice(1), TOY[0]] }); develop(g, 448, 320);
    for (let y = 0; y < 320; y++) { const x = edge(y); rect(g, x - 8, y, 3, 1, "#ffd21c"); rect(g, x - 5, y, 3, 1, "#30a848"); rect(g, x - 2, y, 3, 1, "#2c6cdc"); rect(g, x + 1, y, 448 - x, 1, (y & 3) === 3 ? "#a81820" : "#d02430"); }
    cube(g, 402, 44, 26); text(g, "PIXEL", 402, 80, "#ffffff", 1, 2); text(g, "64", 402, 98, "#ffdb24", 1, 5); rect(g, 366, 146, 74, 1, "#ff8c80"); text(g, c.tag, 402, 154, "#ffffff", 1); c.note.forEach((s, i) => tiny(g, s, 402, 170 + i * 8, "#ffe8a0", 1)); seal(g, 402, 286); return a;
  },
  async tape(c) {   // a cassette's paper: blue on blue, like the machine when you switched it on
    const w = 272, h = 432, [a, g] = cv(w, h), A = "#6c5eb5", B = "#352879"; rect(g, 0, 0, w, h, B); await paint(c, g, { x: 14, y: 52, w: 244, h: 262, mid: 136 + (c.shift ?? 0), scale: .86, up: c.up ?? 8 }); develop(g, w, h);
    rect(g, 0, 0, w, 52, A); rect(g, 0, 314, w, 118, A); rect(g, 0, 0, 14, h, A); rect(g, 258, 0, 14, h, A); rect(g, 14, 50, 244, 2, "#ffffff"); rect(g, 14, 314, 244, 2, "#ffffff"); rainbow(g, 14, 316, 244, 3);
    text(g, "COMMODOT 64", 14, 12, "#ffffff", 0, 2); rainbow(g, 158, 13, 52, 3); text(g, "CASSETTE", 258, 34, "#c8c0ff", 1 * 2); text(g, c.tag, 14, 34, "#c8c0ff"); 
    rect(g, 14, 338, 244, 82, B); const two = first(c); if (two) words(g, two, { x: 136, y: 344, h: 17, middle: true, lean: 0, fit: 200, fill: ["#ffffff", "#c8c0ff"], edge: B, e1: .5 }); words(g, big(c), { x: 136, y: two ? 366 : 350, h: two ? 32 : 46, middle: true, lean: 0, wide: 1.2, fit: 226, fill: INKS[c.ink ?? "gold"], edge: "#10083c", rim: "#ffffff", e1: 1.6, e2: 2.6 });
    tiny(g, c.small, 136, 408, "#ffffff", 1); tiny(g, "PRESS PLAY ON TAPE", 136, 424, "#ffffff", 1); return a;
  },
  async disk(c) {   // the disk itself: a printed label, a metal shutter, the corner cut
    const w = 352, h = 364, [a, g] = cv(w, h), K = c.shell ?? "#2c323c"; rect(g, 0, 0, w, h, K); for (let y = 0; y < h; y += 3) rect(g, 0, y, w, 1, "#ffffff08"); rect(g, 30, 10, 292, 252, "#00000055"); rect(g, 32, 8, 288, 252, "#f0ece0");
    await paint(c, g, { x: 32, y: 26, w: 288, h: 166, mid: 176, scale: .9, up: c.up ?? 60 }); develop(g, w, h); rect(g, 32, 8, 288, 18, c.stripe ?? "#d02430"); text(g, "PIXEL DISK", 38, 13, "#ffffff"); text(g, "HD 1.44 MB", 314, 13, "#ffffff", 2); rect(g, 32, 192, 288, 68, "#f0ece0"); rect(g, 32, 192, 288, 2, "#141420");
    words(g, whole(c), { x: 176, y: 199, h: 34, middle: true, lean: 0, wide: 1.15, fit: 268, fill: ["#141420", "#141420"], edge: "#f0ece0", e1: .1 }); rect(g, 40, 246, 272, 1, "#8c88a0"); text(g, c.tag, 40, 250, "#d02430"); tiny(g, c.small, 314, 252, "#141420", 2);
    rect(g, 86, 276, 184, 88, "#14181e"); rect(g, 90, 276, 176, 88, "#a8aeb8"); for (let y = 278; y < 364; y += 2) rect(g, 90, y, 176, 1, "#b8bec8"); rect(g, 90, 276, 176, 2, "#e8ecf4"); rect(g, 90, 276, 2, 88, "#e8ecf4"); rect(g, 264, 276, 2, 88, "#5c626c"); rect(g, 204, 288, 36, 66, K); rect(g, 204, 288, 36, 2, "#14181e"); rect(g, 204, 288, 2, 66, "#14181e"); text(g, "SLIDE", 122, 318, "#6c727c"); poly(g, [[156, 316], [168, 322], [156, 328]], "#6c727c");
    rect(g, 12, 330, 18, 18, "#0c0e12"); rect(g, 322, 330, 18, 18, "#0c0e12"); rect(g, 324, 332, 14, 8, "#4c5462"); poly(g, [[8, 262], [22, 262], [15, 274]], "#14181e"); return a;
  },
  async disc(c) {   // a jewel case: ribbed black hinge, booklet, a silver mark
    const w = 396, h = 348, [a, g] = cv(w, h); rect(g, 0, 0, w, h, "#0c0c12"); await paint(c, g, { x: 30, y: 6, w: 360, h: 336, mid: 210, up: c.up ?? 0 }); g.save(); const q = g.createLinearGradient(0, 200, 0, 342); q.addColorStop(0, "#00000000"); q.addColorStop(.6, "#000000b0"); g.fillStyle = q; g.fillRect(30, 200, 360, 142); g.restore();
    if (first(c)) words(g, first(c), { x: 210, y: 224, h: 26, middle: true, lean: .16, fit: 280, fill: INKS[c.ink1 ?? "ice"], edge: "#0a0a14", rim: "#0a0a14", e1: 1.6, e2: 2.6 }); words(g, big(c), { x: 212, y: 255, h: 52, middle: true, lean: .16, wide: 1.2, fit: 320, fill: INKS[c.ink ?? "chrome"], edge: c.dark ?? "#0a0a14", rim: "#ffffff", e1: 2.4, e2: 3.4 }); develop(g, w, h);
    rect(g, 0, 0, 26, h, "#14141c"); for (let y = 8; y < h - 8; y += 5) { rect(g, 5, y, 15, 2, "#34343f"); rect(g, 5, y + 2, 15, 1, "#000"); } rect(g, 26, 0, 2, h, "#6c707c"); rect(g, 28, 0, 2, h, "#24242e"); rect(g, 30, 6, 360, 20, "#f0f0f4"); rect(g, 30, 26, 360, 2, "#0c0c12"); silver(g, 42, 16, 8); text(g, "COMPACT PIXEL", 56, 12, "#0c0c12"); text(g, "CD-ROM", 384, 12, "#d02430", 2);
    text(g, c.tag, 40, 325, "#ffdb24"); tiny(g, c.small, 382, 327, "#ffffff", 2); for (const [x, y] of [[90, 0], [300, 0], [90, h - 4], [300, h - 4]]) rect(g, x, y, 34, 4, "#5c606c"); return a;
  },
  async atari(c) {   // one flat colour, a big plain title, a framed painting
    const w = 320, h = 400, [a, g] = cv(w, h), K = c.card ?? "#c85418"; rect(g, 0, 0, w, h, K); rect(g, 13, 107, 294, 254, "#f4e8cc"); await paint(c, g, { x: 16, y: 110, w: 288, h: 248, mid: 160, scale: .9, up: c.up ?? 34 }); develop(g, w, h);
    tower(g, 28, 13, 3, "#f4e8cc"); text(g, "PIXARI 2600", 48, 13, "#f4e8cc", 0, 2); text(g, c.tag, 306, 17, "#f4e8cc", 2); const two = first(c); if (two) words(g, two, { x: 16, y: 39, h: 18, lean: 0, wide: 1.1, fill: ["#f4e8cc", "#f4e8cc"], edge: K, e1: .1 }); words(g, big(c), { x: 16, y: two ? 62 : 46, h: two ? 36 : 50, lean: 0, wide: 1.25, fit: 288, fill: ["#ffffff", "#ffffff"], edge: K, e1: .1 });
    for (const [i, q] of ["#ffdb24", "#f08a1c", "#e02424"].entries()) rect(g, 13, 365 + i * 3, 294, 3, q); tiny(g, c.small, 160, 380, "#ffffff", 1); tiny(g, `PX 26${String(GAMES.findIndex((q) => COVERS[q.id] === c) + 1).padStart(2, "0")}. GAME PROGRAM. ${c.note.join(" ")}`, 160, 389, "#f4e8cc", 1); return a;
  },
};
export const front = (c, id) => FRONT[GAMES.find((q) => q.id === id).on](c);

// ---- spines, drawn lying down and read from top to bottom
const SKIN = { drive: "#000000", super: "#101014", sixty: "#d02430", tape: "#6c5eb5", disk: "#2c323c", disc: "#f0f0f4" };
export async function spine(c, id) {
  const on = GAMES.find((q) => q.id === id).on, F = FORMATS[on], w = F.h, h = F.d, [a, g] = cv(w, h); rect(g, 0, 0, w, h, on === "atari" ? c.card ?? "#c85418" : on === "disk" ? c.shell ?? SKIN.disk : SKIN[on]);
  if (on === "drive") {
    g.fillStyle = "#494949"; for (let x = 6; x < w; x += 16) g.fillRect(x, 0, 1, h); for (let y = 7; y < h; y += 16) g.fillRect(0, y, w, 1); const [t1, t2] = c.title; let x = 126; if (t2) x = words(g, t1, { x, y: 13, h: 20, k: .92, fill: INKS[c.ink1 ?? "ice"], edge: "#0a1046", rim: "#0a1046", e1: 1.6, e2: 2.2, fit: 124 }) + 8; words(g, t2 ?? t1, { x, y: 9, h: 28, lean: .22, wide: 1.08, fit: 392 - x, fill: INKS[c.ink ?? "gold"], edge: c.dark ?? "#460620", rim: "#fff", e1: 2, e2: 3 }); develop(g, w, h);
    const p = (o) => [[14 + o, 10 + o * .4], [104 - o, 10 + o * .4], [113 - o, 23], [104 - o, 36 - o * .4], [14 + o, 36 - o * .4], [5 + o, 23]]; poly(g, p(0), "#b6b6b6"); poly(g, p(2), "#6d6d6d"); poly(g, p(3), "#000"); text(g, "PIXEL DRIVE", 59, 20, "#fff", 1); seal(g, H - 25, 23); return a;
  }
  if (on === "disk") { tiny(g, `${whole(c)}. PIXEL DISK`, 14, 5, c.shell === "#d8d4c4" ? "#141420" : "#c8ccd4"); return a; }
  const plain = on === "disc" ? "#141420" : "#ffffff", s = on === "disc" ? 14 : 24, y = round((h - s) / 2), x = on === "tape" ? 96 : on === "disc" ? 40 : 90;
  if (on === "super") { rect(g, 0, 0, w, 3, "#8c1c2c"); rect(g, 0, h - 3, w, 3, "#8c1c2c"); four(g, 22, h / 2, 5); text(g, "SUPER", 42, h / 2 - 9, "#fff"); text(g, "PIXEL", 42, h / 2 + 2, "#fff"); }
  if (on === "sixty") { cube(g, 24, h / 2, 16); text(g, "PIXEL", 48, h / 2 - 13, "#fff"); text(g, "64", 48, h / 2 - 2, "#ffdb24", 0, 2); }
  if (on === "tape") { rainbow(g, 0, h - 16, w, 2); text(g, "COMMODOT", 12, h / 2 - 9, "#fff"); text(g, "64", 12, h / 2 + 2, "#c8c0ff"); }
  if (on === "disc") { silver(g, 20, 15, 9); text(g, "CD-ROM", w - 10, 12, "#d02430", 2); }
  if (on === "atari") { tower(g, 24, h / 2 - 8, 3, "#f4e8cc"); text(g, "2600", 46, h / 2 - 4, "#f4e8cc"); for (const [i, q] of ["#ffdb24", "#f08a1c", "#e02424"].entries()) rect(g, 0, h - 9 + i * 2, w, 2, q); }
  words(g, whole(c), { x, y, h: s, lean: on === "super" ? .1 : 0, wide: 1.15, fit: w - x - (on === "disc" ? 66 : 16), fill: [plain, plain], edge: g.fillStyle === plain ? plain : "#00000000", e1: .1 }); return a;
}

// ---- backs: the title, three pictures from the game itself, what it is, and the shop's sticker
const wrap = (s, n) => { const out = []; let l = ""; for (const w of s.split(" ")) { if ((l + " " + w).trim().length > n) { out.push(l); l = w; } else l = (l + " " + w).trim(); } return [...out, l]; };
const REAR = {   // title x, y, height, room; pictures; words x, y, letters to a line, ink; bars; sticker
  drive: { t: [160, 16, 28, 276], p: [[20, 60, 280, 156], [20, 224, 136, 80], [164, 224, 136, 80]], s: [20, 313, 46], ink: "#fff", hot: "#ffdb24", bar: [20, 380, 92], tag: [224, 407], under: [16, 310, 288, 64, "#000"] },
  super: { t: [224, 12, 24, 400], p: [[16, 48, 236, 148], [264, 48, 80, 60], [352, 48, 80, 60]], s: [264, 118, 28], ink: "#fff", hot: "#ffdb24", bar: [16, 250, 92], tag: [350, 280], under: [258, 113, 182, 92, "#101014"] },
  sixty: { t: [224, 12, 24, 400], p: [[196, 48, 236, 148], [16, 48, 80, 60], [104, 48, 80, 60]], s: [16, 118, 28], ink: "#fff", hot: "#ffdb24", bar: [340, 250, 92], tag: [98, 280], under: [8, 113, 182, 92, "#8c1420"] },
  tape: { t: [136, 14, 20, 236], p: [[16, 46, 240, 150], [16, 204, 116, 72], [140, 204, 116, 72]], s: [16, 286, 40], ink: "#fff", hot: "#c8c0ff", bar: [16, 366, 70], tag: [180, 394], under: [8, 282, 256, 76, "#352879"] },
  disk: { t: [176, 14, 22, 316], p: [[18, 56, 100, 75], [234, 56, 100, 75], [18, 146, 100, 75]], s: [130, 176, 34], ink: "#141420", hot: "#a01420", tag: [176, 326], under: [124, 170, 216, 88, "#f0ece0"] },
  disc: { t: [198, 14, 24, 330], p: [[28, 50, 220, 150], [260, 50, 108, 71], [260, 129, 108, 71]], s: [28, 210, 56], ink: "#fff", hot: "#ffdb24", bar: [28, 284, 92], tag: [286, 312], under: [22, 205, 352, 66, "#0c0c12"] },
  atari: { t: [160, 14, 26, 284], p: [[16, 52, 288, 140], [16, 200, 140, 72], [164, 200, 140, 72]], s: [16, 280, 47], ink: "#fff", hot: "#ffe8a0", bar: [16, 340, 92], tag: [224, 364] },
};
export async function rear(c, id) {
  const game = GAMES.find((q) => q.id === id), n = GAMES.indexOf(game) + 1, on = game.on, { w, h } = FORMATS[on], R = REAR[on], [a, g] = cv(w, h), K = c.card ?? "#c85418"; rect(g, 0, 0, w, h, on === "atari" ? K : on === "disc" ? "#0c0c12" : on === "disk" ? c.shell ?? SKIN.disk : SKIN[on]);
  if (on === "drive") { g.fillStyle = "#494949"; for (let x = 6; x < w; x += 16) g.fillRect(x, 0, 1, h); for (let y = 14; y < h; y += 16) g.fillRect(0, y, w, 1); }
  if (on === "super") { for (let y = 4; y < h; y += 4) rect(g, 0, y, w, 1, "#24242c"); rect(g, 0, 0, w, 3, "#8c1c2c"); rect(g, 0, h - 3, w, 3, "#8c1c2c"); four(g, 142, 280, 5); text(g, "SUPER PIXEL", 162, 277, "#fff"); }
  if (on === "sixty") { for (let y = 3; y < h; y += 4) rect(g, 0, y, w, 1, "#a81820"); cube(g, 214, 274, 20); text(g, "PIXEL", 244, 263, "#fff"); text(g, "64", 244, 274, "#ffdb24", 0, 2); }
  if (on === "tape") { rainbow(g, 0, 4, w, 1); rainbow(g, 0, h - 9, w, 1); }
  if (on === "disk") { for (let y = 0; y < h; y += 3) rect(g, 0, y, w, 1, "#ffffff08"); silver(g, 176, 98, 46); rect(g, 170, 92, 12, 12, "#14181e"); rect(g, 194, 106, 9, 16, "#14181e"); rect(g, 90, 276, 176, 88, "#a8aeb8"); for (let y = 278; y < h; y += 2) rect(g, 90, y, 176, 1, "#b8bec8"); rect(g, 90, 276, 176, 2, "#e8ecf4"); }
  if (on === "disc") { for (const x of [0, w - 14]) { rect(g, x, 0, 14, h, "#f0f0f4"); g.save(); g.translate(x + (x ? 3 : 11), x ? h / 2 : h / 2); g.rotate(x ? -PI / 2 : PI / 2); text(g, whole(c), 0, 0, "#141420", 1); g.restore(); } silver(g, 160, 312, 18); }
  const [tx, ty, th, room] = R.t, flat = { atari: "#ffffff", disk: c.shell === "#d8d4c4" ? "#141420" : "#f0ece0", tape: "#ffffff" }[on]; words(g, whole(c), { x: tx, y: ty, h: th, middle: true, fit: room, lean: flat ? 0 : .2, fill: flat ? [flat, flat] : INKS[c.ink ?? "gold"], edge: flat ? "#00000000" : c.dark ?? "#460620", rim: flat ? null : "#fff", e1: flat ? .1 : 2, e2: 3 });
  const v = document.createElement("video"); v.muted = true; v.src = URL.createObjectURL(await (await fetch(`/game-paradise/tv/${id}.mp4`)).blob()); await new Promise((ok, no) => { v.onloadeddata = ok; v.onerror = () => no(new Error("no clip for " + id)); });
  g.imageSmoothingEnabled = true; for (const [i, [x, y, pw, ph]] of R.p.entries()) { v.currentTime = v.duration * [.3, .62, .9][i]; await new Promise((ok) => (v.onseeked = ok)); rect(g, x - 2, y - 2, pw + 4, ph + 4, "#b6b6b6"); const cw = min(320, 240 * pw / ph), ch = cw * ph / pw; g.drawImage(v, (320 - cw) / 2, (240 - ch) / 2, cw, ch, x, y, pw, ph); } g.imageSmoothingEnabled = false; develop(g, w, h);
  if (R.under) rect(g, ...R.under); const [sx, sy, len] = R.s; let y = sy; for (const l of wrap(game.about, len)) { text(g, l, sx, y, R.ink); y += 11; } for (const l of wrap(`${game.players} ${game.players === "1" ? "PLAYER" : "PLAYERS"}. RUNS IN THE BROWSER. NOTHING TO INSTALL.`, floor(len * 1.45))) { tiny(g, l, sx, y + 2, R.hot); y += 7; }
  if (R.bar) { const [x0, y0, bw] = R.bar; rect(g, x0, y0, bw, 54, "#fff"); let x = x0 + 6; const r = dice(n * 977); while (x < x0 + bw - 8) { const q = 1 + floor(r() * 3); rect(g, x, y0 + 5, q, 36, "#000"); x += q + 1 + floor(r() * 3); } tiny(g, `7 891${String(n).padStart(3, "0")} 1990${n % 10}`, x0 + bw / 2, y0 + 45, "#000", 1); }
  g.save(); g.translate(...R.tag); g.rotate(-.05); rect(g, -76, -28, 152, 56, "#ffdb24"); rect(g, -76, -28, 152, 15, "#db2424"); text(g, "GAME PARADISE", 0, -24, "#fff", 1); text(g, `GAME ${String(n).padStart(2, "0")}`, 0, -6, "#000", 1, 2); tiny(g, "BACK IN 2 DAYS", 0, 17, "#000", 1); g.restore(); return a;
}
