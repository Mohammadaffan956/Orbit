import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import s from "./Preloader.module.css";

export type Shared = { loaded: number; ready: boolean; shown: number; expand: number };

const PATH =
  "M919.486 547.507C899.916 481.274 1030.31 451.248 1074.72 498.165C1090.28 514.612 1103.31 591.523 1019.5 625.5" +
  "C927 663 762.922 637.74 788.275 514.612C804.037 438.067 910.59 386.617 961.741 377.257" +
  "C1088.06 354.142 1125.09 413.127 1153 440.379C1230.39 515.943 1236.2 660.976 992.431 730.647" +
  "C831.999 776.5 631.999 620.5 754 448.5";
const CENTER = { x: 958, y: 555 };
const RES = 0.5;
const START = 0.8, RAMP = 0.35, SWEEP = 1.2;
const smooth = (t: number) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };

type Props = { bitmap: ImageBitmap | null; hand: string | null; state: { current: Shared }; onWiped: () => void };

export default function Preloader({ bitmap, hand, state, onWiped }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const comp = useRef<HTMLDivElement>(null);
  const pathEl = useRef<SVGPathElement>(null);
  const handEl = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const started = !!bitmap && !!hand;

  useEffect(() => {
    const cv = canvas.current, cp = comp.current, he = handEl.current, ct = counter.current;
    if (!started || !bitmap || !cv || !cp || !he || !ct || !pathEl.current) return;
    const ctx = cv.getContext("2d")!;
    const w = state.current;
    const length = pathEl.current.getTotalLength();
    const path2d = new Path2D(PATH);
    const f = { s: 1, ox: 0, oy: 0 };
    const hasFilter = "filter" in CanvasRenderingContext2D.prototype;
    let base: HTMLCanvasElement | null = null, raf = 0, last = performance.now(), wiped = false;
    const t0 = performance.now();

    const build = () => {
      const W = window.innerWidth, H = window.innerHeight;
      f.s = Math.max(W / 1920, H / 1080);
      f.ox = (W - 1920 * f.s) / 2; f.oy = (H - 1080 * f.s) / 2;
      cp.style.transform = `translate(${f.ox}px, ${f.oy}px) scale(${f.s})`;
      cv.width = Math.round(W * RES); cv.height = Math.round(H * RES);
      const b = document.createElement("canvas");
      b.width = cv.width; b.height = cv.height;
      const c = b.getContext("2d")!;
      const r = 17.3 * f.s * RES, m = 3 * r;
      const k = Math.max((b.width + 2 * m) / bitmap.width, (b.height + 2 * m) / bitmap.height);
      const dw = bitmap.width * k, dh = bitmap.height * k, dx = (b.width - dw) / 2, dy = (b.height - dh) / 2;
      if (hasFilter) { c.filter = `blur(${r}px)`; c.drawImage(bitmap, dx, dy, dw, dh); c.filter = "none"; }
      else {
        const t = document.createElement("canvas");
        t.width = Math.ceil(dw / 12); t.height = Math.ceil(dh / 12);
        t.getContext("2d")!.drawImage(bitmap, 0, 0, t.width, t.height);
        c.imageSmoothingQuality = "high"; c.drawImage(t, dx, dy, dw, dh);
      }
      c.fillStyle = "rgba(217,217,217,0.15)"; c.fillRect(0, 0, b.width, b.height);
      const g = document.createElement("canvas");
      g.width = b.width; g.height = b.height;
      const gc = g.getContext("2d")!, img = gc.createImageData(g.width, g.height);
      for (let i = 0; i < img.data.length; i += 4) { img.data[i] = img.data[i + 1] = img.data[i + 2] = 255; img.data[i + 3] = Math.random() < 0.5 ? 25 : 0; }
      gc.putImageData(img, 0, 0);
      if (hasFilter) c.filter = `blur(${4.2 * f.s * RES}px)`;
      c.drawImage(g, 0, 0);
      c.filter = "none";
      base = b;
    };
    build();
    window.addEventListener("resize", build);

    const frame = (now: number) => {
      if (!pathEl.current) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      const el = (now - t0) / 1000;
      if (el > START) {
        const speed = Math.min(1, (el - START) / RAMP) / SWEEP;
        const cap = w.ready ? 1 : w.loaded * 0.9;
        w.shown = Math.max(w.shown, Math.min(cap, w.shown + speed * dt));
      }
      ct.textContent = `${String(Math.round(w.shown * 100)).padStart(2, "0")}%`;
      if (!wiped && w.ready && w.shown >= 1) { wiped = true; onWiped(); }
      if (!base || !cv.width || !cv.height) return;

      const drawn = w.shown * length, p = pathEl.current.getPointAtLength(drawn), e = w.expand;
      he.style.transform = `translate(${p.x - 276.9}px, ${p.y - 66.2}px)`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(base, 0, 0, cv.width, cv.height);
      if (drawn > 0.5) {
        const k = f.s * e * RES;
        ctx.setTransform(k, 0, 0, k, (f.ox + f.s * CENTER.x * (1 - e)) * RES, (f.oy + f.s * CENTER.y * (1 - e)) * RES);
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.lineWidth = 300 * (0.35 + 0.65 * smooth(w.shown / 0.2));
        ctx.setLineDash([drawn, length + 1]);
        ctx.shadowColor = "#000"; ctx.shadowBlur = 4.2 * 2 * k;
        ctx.stroke(path2d);
        ctx.setLineDash([]); ctx.shadowBlur = 0;
      }
    };
    raf = requestAnimationFrame(frame);

    const gctx = gsap.context(() => {
      gsap.fromTo("[data-pre-scene]", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.out" });
      gsap.fromTo("[data-hand]", { y: 160, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" });
      gsap.fromTo("[data-press]", { opacity: 0 }, { opacity: 1, duration: 0.3, delay: 0.4 });
    }, root);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", build);
      gctx.revert();
    };
  }, [started, bitmap, state, onWiped]);

  return (
    <div className={s.root} ref={root} aria-hidden="true">
      <div className={s.scene} data-pre-scene>
        <canvas ref={canvas} className={s.canvas} />
        <div ref={comp} className={s.comp}>
          <div ref={handEl} className={s.handOuter}>
            <div className={s.hand} data-hand>
              {hand && <img src={hand} alt="" className={s.handImg} />}
              <span className={s.press} data-press />
            </div>
          </div>
        </div>
      </div>
      <p className={`${s.counter} trimD`} data-counter>[<span ref={counter} className={s.num}>00%</span>]</p>
      <svg className={s.hidden}><path ref={pathEl} d={PATH} /></svg>
    </div>
  );
}
