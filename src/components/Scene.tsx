import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import s from "./Scene.module.css";

const TILE = { desktop: 180, mobile: 104 };

function order(n: number): number[] {
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const ranks = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [ranks[i], ranks[j]] = [ranks[j], ranks[i]];
  }
  return ranks;
}
const clamp = (v: number) => Math.min(1, Math.max(0, v));

type Props = { night: string | null; day: string | null; visible: boolean; sectionRef: RefObject<HTMLElement | null> };

export default function Scene({ night, day, visible, sectionRef }: Props) {
  const tilesRef = useRef<HTMLDivElement>(null);

  // Tiles: white squares that fade in, in a fixed shuffled order, as section 2 scrolls up (M5)
  useEffect(() => {
    const box = tilesRef.current;
    if (!box) return;
    let raf = 0, ranks: number[] = [];
    const build = () => {
      box.replaceChildren();
      const W = window.innerWidth, H = window.innerHeight, size = W < 1024 ? TILE.mobile : TILE.desktop;
      const cols = Math.ceil(W / size), rows = Math.ceil(H / size), n = cols * rows;
      ranks = order(n);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const el = document.createElement("div"), l = Math.round(c * size), t = Math.round(r * size);
        Object.assign(el.style, { position: "absolute", background: "#fff", opacity: "0", left: `${l}px`, top: `${t}px`,
          width: `${Math.round((c + 1) * size) - l}px`, height: `${Math.round((r + 1) * size) - t}px` });
        box.appendChild(el);
      }
      update();
    };
    const update = () => {
      raf = 0;
      const sec = sectionRef.current;
      if (!sec) return;
      const q = clamp(1 - sec.getBoundingClientRect().top / window.innerHeight);
      const n = ranks.length;
      Array.from(box.children).forEach((el, i) => {
        const start = 0.2 + (0.55 * ranks[i]) / Math.max(1, n - 1);
        (el as HTMLElement).style.opacity = String(clamp((q - start) / 0.15));
      });
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    const resize = () => build();
    build();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", resize);
    };
  }, [sectionRef]);

  return (
    <div className={`${s.root} ${visible ? s.visible : ""}`} data-scene="root">
      {night && <img className={s.pic} src={night} alt="" />}
      {day && <img className={`${s.pic} ${s.day}`} src={day} alt="" />}
      <div className={s.glow} data-scene="glow" />
      <div className={s.shade} />
      <div className={s.tiles} ref={tilesRef} />
    </div>
  );
}
