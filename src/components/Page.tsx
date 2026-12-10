import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Scene from "./Scene";
import Preloader from "./Preloader";
import type { Shared } from "./Preloader";
import Nav from "./Nav";
import Hero from "./Hero";
import Clarity from "./Clarity";
import Home from "./Home";
import { CONTENT } from "../content";
import { bakePair } from "../lib/scene";
import { loadBlob } from "../lib/loadImages";

// Local copy first (public/img/hand.webp), then the remote one. If neither loads, the page still works without the preloader.
const HANDS = ["/img/hand.webp", "https://assets.uberdesigner.ai/lucid/hand.webp"];
const RING_LEN = 2 * Math.PI * 85.29;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const q = gsap.utils.selector(document.body);

const blurIn = (tl: gsap.core.Timeline, sel: string, at: number, px: number, dur: number, extra: gsap.TweenVars = {}) =>
  tl.fromTo(q(sel), { opacity: 0, filter: `blur(${px}px)`, ...extra },
    { opacity: 1, filter: "blur(0px)", yPercent: 0, duration: dur, ease: "power2.out", clearProps: "filter,transform" }, at);

const revealChars = (tl: gsap.core.Timeline, scope: string, at: number) => {
  tl.set(q(scope), { opacity: 1 }, at);
  q(`${scope} [data-line]`).forEach((line) =>
    tl.fromTo(line.querySelectorAll("[data-char]"), { opacity: 0, filter: "blur(18px)", xPercent: -30 },
      { opacity: 1, filter: "blur(0px)", xPercent: 0, duration: 0.8, ease: "power2.out", stagger: 0.035, clearProps: "filter,transform" }, at));
};

const setRing = (v: number) => {
  const r = document.querySelector<SVGCircleElement>("[data-ring]");
  r?.style.setProperty("stroke-dasharray", `${(RING_LEN * v) / 100} ${RING_LEN}`);
};

export default function Page() {
  const reduced = useState(reducedMotion)[0];
  const st = useRef<Shared>({ loaded: 0, ready: false, shown: 0, expand: 1 });
  const clarityRef = useRef<HTMLElement>(null);
  const [night, setNight] = useState<string | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [hand, setHand] = useState<string | null>(null);
  const [bitmap, setBitmap] = useState<ImageBitmap | null>(null);
  const [failed, setFailed] = useState(false);
  const [noHand, setNoHand] = useState(false);
  const [showPre, setShowPre] = useState(!reduced);
  const [wiped, setWiped] = useState(false);
  const onWiped = useCallback(() => setWiped(true), []);

  // M0 · loading
  useEffect(() => {
    let stale = false;
    const urls: string[] = [];
    document.documentElement.style.overflow = "hidden";
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const prog = { hand: 0, pics: 0 };
    const upd = () => { st.current.loaded = Math.max(st.current.loaded, (prog.hand + 2 * prog.pics) / 3); };
    (async () => {
      try {
        const fonts = Promise.all([
          document.fonts.load('400 1em "Geist"'), document.fonts.load('500 1em "Geist"'), document.fonts.load('italic 400 1em "Instrument Serif"'),
        ]).catch(() => undefined);
        const handP = (async () => {
          for (const u of HANDS) {
            try { return await loadBlob(u, (p) => { prog.hand = p; upd(); }); } catch { /* try the next one */ }
          }
          prog.hand = 1; upd();
          return null;
        })();
        const pics = bakePair(CONTENT.art, (p) => { prog.pics = p; upd(); });
        const [nb, hb] = await Promise.all([pics.night, handP]);
        if (stale) return;
        if (!hb) { setNoHand(true); setShowPre(false); }
        const bmp = await createImageBitmap(nb);
        if (stale) { bmp.close(); return; }
        const url = (b: Blob) => { const u = URL.createObjectURL(b); urls.push(u); return u; };
        setBitmap(bmp); setNight(url(nb)); if (hb) setHand(url(hb));
        const db = await pics.day;
        const dayUrl = url(db);
        const im = new Image(); im.src = dayUrl; await im.decode();
        await fonts;
        if (stale) return;
        setDay(dayUrl);
        st.current.loaded = 1; st.current.ready = true;
      } catch (e) {
        console.error(e);
        if (!stale) { setFailed(true); setShowPre(false); }
      }
    })();
    return () => { stale = true; urls.forEach(URL.revokeObjectURL); };
  }, []);

  // Reduced motion or a failed load: show the page at once
  const instant = reduced || failed || noHand;
  useEffect(() => {
    if (!instant || !(day || failed)) return;
    const ctx = gsap.context(() => {
      gsap.set(q('[data-scene="root"]'), { "--sun": 1 });
      setRing(87);
      gsap.to(q('[data-reveal]:not([data-reveal^="clarity"])'), { opacity: 1, duration: 0.4, ease: "power1.out" });
    });
    document.documentElement.style.overflow = "";
    return () => ctx.revert();
  }, [instant, day, failed]);

  // M2 · intro, once the wipe is complete
  useEffect(() => {
    if (!wiped) return;
    const root = q('[data-scene="root"]')[0] as HTMLElement;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.to(q("[data-hand]"), { y: 900, duration: 0.55, ease: "power2.in" }, 0)
        .to(q("[data-counter]"), { opacity: 0, duration: 0.35, ease: "power1.in" }, 0.1);
      blurIn(tl, '[data-reveal="nav"]', 0.2, 8, 0.5);
      tl.to(st.current, { expand: 7, duration: 0.7, ease: "power2.in", onComplete: () => {
        setShowPre(false);
        document.documentElement.style.overflow = "";
      } }, 0.3);
      revealChars(tl, '[data-reveal="headline"]', 0.75);
      blurIn(tl, '[data-reveal="lead"]', 1.3, 10, 0.6);
      blurIn(tl, '[data-reveal="demo"]', 1.5, 10, 0.6);
      tl.fromTo(q('[data-scene="glow"]'), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.out" }, 1.6)
        .to(q('[data-scene="glow"]'), { opacity: 0, duration: 0.9, ease: "power1.inOut" }, 2.05)
        .fromTo(root, { "--sun": 0 }, { "--sun": 1, duration: 1.1, ease: "power2.inOut" }, 1.75);
      blurIn(tl, '[data-reveal="card"]', 1.9, 10, 0.7, { yPercent: 6 });
      blurIn(tl, '[data-reveal="discover"]', 1.95, 10, 0.6);
      const ring = { v: 0 };
      setRing(0);
      tl.to(ring, { v: 87, duration: 1.2, ease: "power2.out", onUpdate: () => setRing(ring.v) }, 2.1);
    });
    return () => ctx.revert();
  }, [wiped]);

  // M3 · nav theme and M4 · section 2 reveal, on scroll
  useEffect(() => {
    const sec = clarityRef.current, nav = document.querySelector<HTMLElement>("[data-nav]");
    if (!sec || !nav) return;
    let raf = 0, played = false;
    const observers: IntersectionObserver[] = [];
    const ctx = gsap.context(() => {});
    const play = () => {
      played = true;
      ctx.add(() => {
        if (reduced) { gsap.to(q('[data-reveal^="clarity"]'), { opacity: 1, duration: 0.4, ease: "power1.out" }); return; }
        const tl = gsap.timeline();
        revealChars(tl, '[data-reveal="clarity-headline"]', 0);
        blurIn(tl, '[data-reveal="clarity-text"]', 0.45, 10, 0.6);
        q('[data-reveal="clarity-card"]').forEach((card, i) => {
          const rise = () => gsap.fromTo(card, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", delay: 0.6 + i * 0.2 });
          if (card.getBoundingClientRect().top < window.innerHeight) rise();
          else {
            const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { io.disconnect(); gsap.fromTo(card, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }); } });
            io.observe(card); observers.push(io);
          }
        });
      });
    };
    const check = () => {
      raf = 0;
      const light = sec.getBoundingClientRect().top <= window.innerHeight * 0.1;
      nav.dataset.theme = light ? "light" : "dark";
      if (light && !played) play();
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(check); };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    check();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      observers.forEach((o) => o.disconnect());
      ctx.revert();
    };
  }, [reduced]);

  return (
    <>
      <Scene night={night} day={day} visible={instant ? !!day || failed : !!night} sectionRef={clarityRef} />
      <Nav />
      <main>
        <Hero />
        <Clarity ref={clarityRef} />
        <Home />
      </main>
      {showPre && <Preloader bitmap={bitmap} hand={hand} state={st} onWiped={onWiped} />}
    </>
  );
}
