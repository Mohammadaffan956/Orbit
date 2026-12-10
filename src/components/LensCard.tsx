import s from "./LensCard.module.css";
import { ArrowL, ArrowR } from "./Icons";
import { CONTENT } from "../content";

export default function LensCard() {
  const L = CONTENT.lens;
  return (
    <aside className={s.card} data-reveal="card">
      <div className={s.head}>
        <p className={`${s.title} trimB`}>{L.title}</p>
        <hr className={s.rule} />
        <div className={s.row}>
          <div className={s.item}><span className={s.muted}>01</span><span className={s.name}>{L.item}</span></div>
          <div className={s.btns}>
            <button className={s.btn} aria-label="Previous"><ArrowL className={s.arrow} /></button>
            <button className={s.btn} aria-label="Next"><ArrowR className={s.arrow} /></button>
          </div>
        </div>
      </div>
      <div className={s.content}>
        <div className={s.visual}>
          <svg viewBox="0 0 175.694 175.694" className={s.svg} aria-hidden="true">
            <defs>
              <linearGradient id="ring-grad" gradientUnits="userSpaceOnUse" gradientTransform="rotate(90 87.847 87.847)" x1="87.8473" y1="0" x2="19.1388" y2="27.334">
                <stop stopColor="var(--blue)" /><stop offset="1" stopColor="var(--blue-deep)" />
              </linearGradient>
            </defs>
            <circle cx="87.847" cy="87.847" r="87.847" fill="var(--glass-button)" />
            <circle data-ring cx="87.847" cy="87.847" r="85.29" fill="none" stroke="url(#ring-grad)" strokeWidth="5.12"
              transform="rotate(-90 87.847 87.847)" strokeDasharray={`${2 * Math.PI * 85.29 * 0.87} ${2 * Math.PI * 85.29}`} />
          </svg>
          <div className={s.score}><span className={s.num}>87</span><span className={s.scoreLabel}>{L.scoreLabel}</span></div>
        </div>
        <dl className={s.metrics}>
          {L.metrics.map((m) => <div key={m.label} className={s.metric}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}
        </dl>
      </div>
    </aside>
  );
}
