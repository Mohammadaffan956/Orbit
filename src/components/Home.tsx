import s from "./Home.module.css";
import { ArrowUR } from "./Icons";
import { CONTENT } from "../content";
import { home } from "../content/home";

const Title = ({ lines, id }: { lines: [string, string]; id?: string }) => (
  <h2 className={s.h2} id={id}>{lines[0]}<br />{lines[1]}</h2>
);

export default function Home() {
  const { how, industries, cta, footer } = home;
  return (
    <>
      <section id="platform" className={s.section}>
        <Title lines={how.title} />
        <ol className={s.steps}>
          {how.steps.map((st, i) => (
            <li key={st.title} className={s.step}>
              <span className={s.num}>{`0${i + 1}`}</span>
              <h3 className={s.h3}>{st.title}</h3>
              <p>{st.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="industries" className={s.section}>
        <Title lines={industries.title} />
        <div className={s.grid}>
          {industries.items.map((it) => (
            <article key={it.title} className={s.card}>
              <h3 className={s.h3}>{it.title}</h3>
              <p>{it.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={s.ctaWrap}>
        <div className={s.cta}>
          <h2 className={s.ctaTitle}>{cta.title}</h2>
          <p className={s.ctaText}>{cta.text}</p>
          <a href="#" className={s.btn}><span className={s.btnLabel}>{cta.button}</span><span className={s.btnCircle}><ArrowUR className={s.icon} /></span></a>
        </div>
      </section>

      <footer className={s.footer}>
        <div className={s.fTop}>
          <a href="#top" className={s.brand}>{CONTENT.brand}</a>
          <div className={s.cols}>
            {footer.cols.map((c) => (
              <nav key={c.title} className={s.col}>
                <h4>{c.title}</h4>
                {c.links.map((l) => <a key={l} href="#">{l}</a>)}
              </nav>
            ))}
          </div>
        </div>
        <p className={s.note}>{footer.note}</p>
      </footer>
    </>
  );
}
