import s from "./Hero.module.css";
import Chars from "./Chars";
import LensCard from "./LensCard";
import { ArrowUR } from "./Icons";
import { CONTENT } from "../content";

export default function Hero() {
  const h = CONTENT.hero;
  return (
    <section id="top" className={s.hero}>
      <h1 className={s.h1} aria-label={h.line1.join("") + h.line2} data-reveal="headline">
        <span className={`${s.line} trimD`} data-line aria-hidden="true"><Chars text={h.line1[0]} /><span className={s.serif}><Chars text={h.line1[1]} /></span></span>
        <span className={`${s.line} ${s.indent} trimD`} data-line aria-hidden="true"><Chars text={h.line2} /></span>
      </h1>
      <div className={s.lead} data-reveal="lead">{h.lead.map((p) => <p key={p} className="trimB">{p}</p>)}</div>
      <div className={s.demoRow}>
        <a href="#" className={s.demo} data-reveal="demo"><span className={s.demoLabel}>{h.demo}</span><span className={s.demoCircle}><ArrowUR className={s.icon} /></span></a>
      </div>
      <LensCard />
      <a href="#clarity" className={s.discover} data-reveal="discover"><span className={s.down}>↓</span><span className={s.dtext}>{h.discover}</span></a>
    </section>
  );
}
