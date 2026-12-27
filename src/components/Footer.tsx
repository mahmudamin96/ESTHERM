import Link from "next/link";
import { Svg } from "./Svg";
import { Subscribe } from "./forms";
import { site } from "@/lib/site";

const cols = [
  ["Platform", [["Technology", "/platform"], ["Capabilities", "/platform#capabilities"], ["Advantage", "/platform#comparison"]]],
  ["Applications", [["THERMAL FAILURE", "/applications/thermal"], ["CHEMICAL FAILURE", "/applications/chemical"], ["MECHANICAL FAILURE", "/applications/mechanical"], ["ARCO", "/applications/escure"]]],
  ["Company", [["Engineering Partners", "/partners"], ["Resources", "/news"], ["Careers", "/careers"]]],
  ["Legal", [["Privacy Policy", "/privacy"], ["Terms of Use", "/terms"]]],
] as const;

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-row">
        {cols.map(([t, l]) => (
          <nav key={t} aria-label={t}><h2>{t}</h2><ul>{l.map(([n, h]) => <li key={n}><Link href={h}>{n}</Link></li>)}</ul></nav>
        ))}
        <div className="foot-right">
          <h2>Stay Connected</h2>
          <Subscribe arrow={<Svg name="input-arrow" />} />
          <p>Follow us</p>
          <div className="social">
            {(Object.keys(site.social) as (keyof typeof site.social)[]).map((k) => (
              <a key={k} href={site.social[k]} target="_blank" rel="noreferrer" aria-label={k}><Svg name={k} /></a>
            ))}
          </div>
        </div>
      </div>
      <svg width="0" height="0" aria-hidden className="defs"><linearGradient id="foot-grad" gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="1390" y2="0"><stop stopColor="#1B1918" /><stop offset=".35" stopColor="#3A3837" /><stop offset="1" stopColor="#A5A3A0" /></linearGradient></svg>
      <Svg name="footer-mask" className="foot-logo" />
    </footer>
  );
}
