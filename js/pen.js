// A pen that only knows whole pixels, and the PRECINCT letters turned into dots.
export const canvas = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
export class Pen {
  constructor(w, h) { this.c = canvas(w, h); this.w = this.c.width; this.h = this.c.height; this.g = this.c.getContext("2d", { willReadFrequently: true }); this.g.imageSmoothingEnabled = false; }
  r(x, y, w, h, c) { this.g.fillStyle = c; this.g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); return this; }
  frame(x, y, w, h, c) { return this.r(x, y, w, 1, c).r(x, y + h - 1, w, 1, c).r(x, y, 1, h, c).r(x + w - 1, y, 1, h, c); }
  disc(cx, cy, rad, c, flat = 1) { const q = rad * flat; for (let y = -Math.ceil(q); y <= q; y++) { const s = Math.round(Math.sqrt(Math.max(0, 1 - (y / q) ** 2)) * rad); this.r(cx - s, cy + y, s * 2 + 1, 1, c); } return this; }
  line(x0, y0, x1, y1, c, t = 1) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) this.r(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, t, t, c); return this; }
  put(img, x, y) { this.g.drawImage(img, Math.round(x), Math.round(y)); return this; }
  // PRECINCT is drawn on a grid of 16; thresholded, it lands on whole pixels
  text(s, x, y, c, { al = 0, size = 16, font = "PRECINCT" } = {}) { const t = letters(s, c, size, font); return this.put(t, x - t.width * al, y); }
}
const kept = new Map();
export function letters(s, c, size = 16, font = "PRECINCT") {
  const key = [s, c, size, font].join("|"); if (kept.has(key)) return kept.get(key);
  const m = canvas(1, 1).getContext("2d"); m.font = `${size}px ${font}`; const w = Math.ceil(m.measureText(s).width), o = canvas(w + 2, size * 1.25), g = o.getContext("2d"); g.font = m.font; g.fillStyle = c; g.textBaseline = "alphabetic"; g.fillText(s, 0, size);
  const im = g.getImageData(0, 0, o.width, o.height), d = im.data; for (let i = 3; i < d.length; i += 4) d[i] = d[i] > 110 ? 255 : 0; g.putImageData(im, 0, 0); kept.set(key, o); return o;
}
export const rnd = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
