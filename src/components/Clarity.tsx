import type { Ref } from "react";
import s from "./Clarity.module.css";
import Chars from "./Chars";
import StatCard from "./StatCard";
import { CONTENT } from "../content";

export default function Clarity({ ref }: { ref?: Ref<HTMLElement> }) {
  const c = CONTENT.clarity;
  return (
    <section id="clarity" ref={ref} className={s.section}>
      <h2 className={s.h2} aria-label={c.line1.join("") + c.line2} data-reveal="clarity-headline">
        <span className={`${s.line} trimD`} data-line aria-hidden="true"><Chars text={c.line1[0]} /><span className={s.serif}><Chars text={c.line1[1]} /></span></span>
        <span className={`${s.line} ${s.sky} trimD`} data-line aria-hidden="true"><Chars text={c.line2} /></span>
      </h2>
      <p className={`${s.text} trimB`} data-reveal="clarity-text">{c.text}</p>
      <div className={s.cards}>
        {c.stats.map((st, i) => (
          <div key={st.value} className={s.wrap} data-reveal="clarity-card">
            <StatCard value={st.value} text={st.text} index={`0${i + 1}`} accent={i === 2} />
          </div>
        ))}
      </div>
    </section>
  );
}
