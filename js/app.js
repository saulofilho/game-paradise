import { GAMES, COUNT } from "./games.js";
import { Shop } from "./shop.js";
import { Counter, day } from "./counter.js";
import { letters } from "./pen.js";

const $ = (s) => document.querySelector(s), root = document.documentElement, calm = matchMedia("(prefers-reduced-motion:reduce)");
const read = (k) => { try { return JSON.parse(localStorage.getItem("game-paradise-" + k)); } catch { return null; } }, save = (k, v) => { try { localStorage.setItem("game-paradise-" + k, JSON.stringify(v)); } catch {} };
const T = {
  off: "Close the shop", on: "Open the shop", take: "Take %1", outside: "%1, rented by you", front: "Front of the %1 box", rear: "Back of the %1 box", ch: "CH", tape: "Game %1", one: "1 player", two: "1 or 2 players", play: "Rent and play", again: "Play again", site: "See the game's site", rented: "Rented", late: "It is late. Nobody charges for that here.",
  introTouch: "Tap a box to take it to the counter, watch the game on the television, read the back and play.", member: "Member no. %1", count: "%1 of %2 games", hint: "Every game you rent gets a stamp. The card is kept in this browser only.", full: "The card is full. Take a sweet from the jar.",
};
const t = (k, ...a) => a.reduce((s, v, i) => s.replace(`%${i + 1}`, v), T[k]); let lit = read("open") !== false;
let book = read("book"); if (!book?.no) { book = { no: String(1000 + Math.floor(Math.random() * 9000)), out: {}, stamps: {} }; save("book", book); }
const store = { out: (id) => book.out[id], rent(id) { book.out[id] = Date.now(); book.stamps[id] ??= Date.now(); save("book", book); }, give(id) { delete book.out[id]; save("book", book); } };

let last = -1, pushed = false, from = null;
const shop = new Shop($("#shop"), { on: lit, out: (i) => !!store.out(GAMES[i].id), onLight: toggle, onPick: (i) => { location.hash = GAMES[i].id; } });
const counter = new Counter($("#counter"), { t, store, onAsk: leave, onChange: () => { shop.draw(); names(); card(); }, onClosed: () => { const i = last; last = -1; (from ?? shop.btn[i])?.focus({ preventScroll: true }); shop.point(-1); from = null; sync(); } });

function toggle() { lit = !lit; save("open", lit); root.classList.toggle("night", !lit); shop.light(lit); words(); }
function names() { shop.btn.forEach((b, i) => b.setAttribute("aria-label", t(store.out(GAMES[i].id) ? "outside" : "take", GAMES[i].name))); }
function words() { $("#light").textContent = t(lit ? "off" : "on"); shop.sign.setAttribute("aria-label", t(lit ? "off" : "on")); names(); card(); }
function card() {
  const n = Object.keys(book.stamps).length; $(".member").textContent = t("member", book.no); $(".count").textContent = t("count", n, COUNT); $(".hint").textContent = t(n >= COUNT ? "full" : "hint");
  $(".stamps").replaceChildren(...GAMES.map((g, i) => { const li = document.createElement("li"), at = book.stamps[g.id]; li.textContent = String(i + 1).padStart(2, "0"); if (at) { li.className = "on"; li.style.setProperty("--turn", ((i * 37) % 17) - 8 + "deg"); const b = document.createElement("b"), d = document.createElement("small"); b.textContent = g.name; d.textContent = day(at).slice(0, -5); li.replaceChildren(b, d); } return li; }));
}
// the address says which box is on the counter, so a link can point at one and Back puts it away
function leave() { if (pushed) { pushed = false; history.back(); } else { history.replaceState(null, "", location.pathname + location.search); sync(); } }
function sync() { const i = GAMES.findIndex((g) => "#" + g.id === location.hash); if (counter.open) { if (i !== last) counter.hide(shop.rect(last), () => shop.take(-1)); return; } if (i < 0) return; last = i; counter.show(i, shop.rect(i), () => shop.take(i)); }
addEventListener("hashchange", () => { pushed = GAMES.some((g) => "#" + g.id === location.hash); sync(); });
document.addEventListener("click", (e) => { const a = e.target.closest('main a[href^="#"]'); if (a) from = a; });

// ---- the television on the wall: whatever box you point at, or one game after another
const wall = document.createElement("video"); wall.muted = wall.playsInline = true; wall.preload = "auto"; let ch = Math.floor(Math.random() * COUNT), since = 0, seen = true, drawn = 0;
const noise = document.createElement("canvas"); noise.width = 68; noise.height = 52; const ng = noise.getContext("2d"), ni = ng.createImageData(68, 52);
function tune(i) { ch = i; since = performance.now(); wall.src = `tv/${GAMES[i].id}.mp4`; wall.currentTime = 0; if (!calm.matches) wall.play().catch(() => {}); }
wall.addEventListener("ended", () => tune(shop.hot >= 0 ? shop.hot : (ch + 7) % COUNT)); wall.addEventListener("seeked", () => paint(performance.now())); wall.addEventListener("loadeddata", () => { if (calm.matches) wall.currentTime = 1; }); shop.onHot = (i) => i !== ch && tune(i);
function paint(now) { const c = shop.glass, g = c.getContext("2d"), age = now - since; g.imageSmoothingEnabled = true; if (!calm.matches && (age < 260 || wall.readyState < 2)) { const d = ni.data; for (let i = 0; i < d.length; i += 4) { d[i] = d[i + 1] = d[i + 2] = Math.random() * 230; d[i + 3] = 255; } ng.putImageData(ni, 0, 0); g.drawImage(noise, 0, 0); } else if (wall.readyState >= 2) g.drawImage(wall, 0, 0, 68, 52); if (age < 2200 || calm.matches) { const s = `${t("ch")} ${String(ch + 1).padStart(2, "0")}`; g.drawImage(letters(s, "#000000"), 4, 1); g.drawImage(letters(s, "#5cff6a"), 3, 0); } g.fillStyle = "rgba(0,0,0,.18)"; for (let y = 0; y < 52; y += 2) g.fillRect(0, y, 68, 1); g.fillStyle = "rgba(255,255,255,.14)"; g.fillRect(4, 3, 18, 1); g.fillRect(4, 4, 1, 9); }
function loop(now) { if (seen && !document.hidden && !counter.open && now - drawn > 70) { drawn = now; paint(now); } requestAnimationFrame(loop); }
new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !calm.matches) wall.play().catch(() => {}); else wall.pause(); }).observe(shop.glass);

$("#light").onclick = toggle; if (matchMedia("(hover:none)").matches) $(".intro").textContent = t("introTouch");
let w = root.clientWidth; addEventListener("resize", () => { if (root.clientWidth !== w && shop.faces) { w = root.clientWidth; shop.layout(); } });
root.classList.toggle("night", !lit); words(); await document.fonts.load("16px PRECINCT"); await shop.ready(); root.classList.add("ready"); tune(ch); if (!calm.matches) requestAnimationFrame(loop); sync();
