import s from "./Nav.module.css";
import { ArrowUR } from "./Icons";
import { CONTENT } from "../content";

const HREF: Record<string, string> = { Platform: "#platform", Industries: "#industries" };

export default function Nav() {
  return (
    <header className={s.nav} data-reveal="nav" data-nav data-theme="dark">
      <a href="#top" aria-label={`${CONTENT.brand} home`} className={s.brand}>{CONTENT.brand}</a>
      <nav className={s.pill}>{CONTENT.nav.links.map((l) => <a key={l} href={HREF[l] ?? "#"}>{l}</a>)}</nav>
      <div className={s.cta}>
        <a href="#" className={s.label}>{CONTENT.nav.cta}</a>
        <a href="#" className={s.circle} aria-label={CONTENT.nav.cta}><ArrowUR className={s.icon} /></a>
      </div>
    </header>
  );
}
