// The counter: the box turns in your hand, the game runs on the shop's big television, and the slip gets its stamp.
import { GAMES } from "./games.js";
const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches, day = (t) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
export const DUE = 2 * 864e5; export { day };

export class Counter {
  constructor(d, { t, store, onAsk, onClosed, onChange }) {
    Object.assign(this, { d, t, store, onClosed, onChange, onAsk, open: false, ry: 24, rx: -4 }); const q = (s) => d.querySelector(s); this.q = q; this.stage = q(".stage"); this.box = q(".case"); this.video = q("video"); this.slip = q(".slip");
    q("[data-do=back]").onclick = onAsk; q("[data-do=turn]").onclick = () => this.turn(); q("[data-do=play]").onclick = () => { store.rent(this.game.id); setTimeout(() => { this.words(true); onChange(); }, 60); }; q("[data-do=return]").onclick = () => { store.give(this.game.id); this.words(); onChange(); onAsk(); };
    d.addEventListener("cancel", (e) => { e.preventDefault(); onAsk(); }); d.addEventListener("click", (e) => { if (e.target === d || e.target.classList.contains("desk")) onAsk(); });
    d.addEventListener("keydown", (e) => { if (e.metaKey || e.ctrlKey || e.altKey) return; const s = { ArrowLeft: -30, ArrowRight: 30 }[e.key]; if (s) { e.preventDefault(); this.ry += s; this.pose(true); } });
    let from = null; this.stage.addEventListener("pointerdown", (e) => { from = { x: e.clientX, y: e.clientY, ry: this.ry, rx: this.rx, far: 0 }; this.stage.setPointerCapture(e.pointerId); });
    this.stage.addEventListener("pointermove", (e) => { if (!from) return; const dx = e.clientX - from.x, dy = e.clientY - from.y; from.far = Math.max(from.far, Math.hypot(dx, dy)); this.ry = from.ry + dx * .55; this.rx = Math.max(-24, Math.min(24, from.rx - dy * .2)); this.pose(false); });
    const up = () => { if (from && from.far < 6) this.turn(); from = null; }; this.stage.addEventListener("pointerup", up); this.stage.addEventListener("pointercancel", () => (from = null));
    addEventListener("resize", () => this.open && this.size());
  }
  size() { const { w, h, d, side, top } = this.game.box, wide = innerWidth >= 860, room = wide ? Math.min((innerHeight - 170) / h, (Math.min(innerWidth, 1240) * .5) / (w + d * .6)) : Math.min((innerHeight * .44) / h, (innerWidth - 40) / (w + d * .6)), u = Math.max(.5, Math.floor(room * 4) / 4); for (const [k, v] of [["--u", u + "px"], ["--w", w], ["--h", h], ["--deep", d], ["--side", side], ["--top", top]]) this.d.style.setProperty(k, v); }
  pose(soft) { this.box.style.transition = soft && !calm() ? "transform .5s cubic-bezier(.3,.8,.3,1)" : "none"; this.box.style.transform = `rotateX(${this.rx}deg) rotateY(${this.ry}deg)`; }
  turn() { const back = Math.cos(this.ry * Math.PI / 180) < 0; this.ry = Math.round((this.ry - (back ? 204 : 24)) / 360) * 360 + (back ? 384 : 204); this.rx = -4; this.pose(true); }
  async show(i, from, lifted) {
    const g = this.game = GAMES[i]; this.open = true; this.n = i; this.ry = 24; this.rx = -4; const src = `img/box/${g.id}`, q = this.q; q(".front").src = src + ".webp"; q(".rear").src = src + "-back.webp"; q(".front").alt = this.t("front", g.name); q(".rear").alt = this.t("rear", g.name);
    const s = new Image(); s.onload = () => { const c = q(".spine"), k = c.getContext("2d"); c.width = g.box.d; c.height = g.box.h; k.translate(g.box.d, 0); k.rotate(Math.PI / 2); k.drawImage(s, 0, 0); }; s.src = src + "-spine.webp";
    this.video.src = `tv/${g.id}.mp4`; if (calm()) this.video.pause(); else this.video.play().catch(() => {}); q(".osd").textContent = `${this.t("ch")} ${String(i + 1).padStart(2, "0")}`; const o = q(".osd"); o.style.animation = "none"; void o.offsetWidth; o.style.animation = "";
    this.size(); this.words(); this.d.showModal(); this.d.scrollTop = 0; this.d.classList.remove("leaving"); q("[data-do=play]").focus({ preventScroll: true }); this.pose(false);
    if (from && !calm()) { const r = this.stage.getBoundingClientRect(), k = from.height / (this.game.box.h * parseFloat(this.d.style.getPropertyValue("--u"))), dx = from.left + from.width / 2 - r.left - r.width / 2, dy = from.top + from.height / 2 - r.top - r.height / 2; this.box.animate([{ transform: `translate3d(${dx}px,${dy}px,0) scale(${k}) rotateY(0deg)` }, { transform: `translate3d(${dx * .4}px,${dy * .4 - 40}px,0) scale(${k + (1 - k) * .7}) rotateY(-14deg)`, offset: .55 }, { transform: "rotateX(-4deg) rotateY(24deg)" }], { duration: 620, easing: "cubic-bezier(.3,.7,.3,1)" }); this.d.classList.add("coming"); setTimeout(() => this.d.classList.remove("coming"), 640); } lifted();
  }
  async hide(to, down) {
    if (!this.open) return; this.open = false; this.d.classList.add("leaving"); if (to && !calm()) { const r = this.stage.getBoundingClientRect(), k = to.height / (this.game.box.h * parseFloat(this.d.style.getPropertyValue("--u"))), dx = to.left + to.width / 2 - r.left - r.width / 2, dy = to.top + to.height / 2 - r.top - r.height / 2; await this.box.animate([{ transform: this.box.style.transform }, { transform: `translate3d(${dx}px,${dy}px,0) scale(${k}) rotateY(0deg)` }], { duration: 420, easing: "cubic-bezier(.5,.1,.5,1)", fill: "forwards" }).finished; this.box.getAnimations().forEach((a) => a.cancel()); }
    this.video.pause(); this.d.close(); this.d.classList.remove("leaving"); down(); this.onClosed();
  }
  words(fresh = false) {
    const g = this.game, { t, q } = this; if (!g) return; const out = this.store.out(g.id), n = String(this.n + 1).padStart(2, "0");
    q(".slip h2").textContent = g.name; q(".no").textContent = t("tape", n); q(".about").textContent = g.about; q(".players").textContent = `${t(g.players === "1" ? "one" : "two")}. ${g.box.name}, ${g.box.kind}.`; const play = q("[data-do=play]"); play.href = g.url; play.textContent = t(g.soon ? "site" : out ? "again" : "play"); this.d.setAttribute("aria-label", g.name);
    q(".took").textContent = out ? day(out) : ""; q(".due").textContent = out ? day(out + DUE) : ""; q(".late").textContent = out && Date.now() > out + DUE ? t("late") : ""; const st = q(".stamp"); st.hidden = !out; st.textContent = t("rented"); st.classList.toggle("fresh", fresh); q("[data-do=return]").hidden = !out;
  }
}
