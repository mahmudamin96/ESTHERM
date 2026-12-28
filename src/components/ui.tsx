import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { HeroVideo } from "./HeroVideo";
import { Svg } from "./Svg";
import { articles, contacts, failureModes } from "@/lib/site";

export const nl = (s: string) =>
  s.split("\n").map((l, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {l}
    </Fragment>
  ));

type Tone = "dark" | "black" | "cream";

export function Btn({ href, children, tone, arrow = true }: { href: string; children: ReactNode; tone?: "gold" | "red"; arrow?: boolean }) {
  return (
    <Link href={href} className={`btn ${tone ?? ""}`}>
      <span>{children}</span>
      {arrow && (
        <span className="btn-arrow">
          <Svg name="arrow-cream" />
          <Svg name="arrow-cream" />
        </span>
      )}
    </Link>
  );
}

export function Section({ tone = "dark", line, id, className, children }: { tone?: Tone; line?: boolean; id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`sec ${tone} ${line ? "line" : ""} ${className ?? ""}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function Head({ title, sub, right, wide, light }: { title: string; sub?: ReactNode; right?: ReactNode; wide?: number; light?: boolean }) {
  return (
    <div className="head">
      <div style={{ maxWidth: wide ?? 593 }}>
        <h2 data-m="lines">{nl(title)}</h2>
        {sub && <p className={`sub ${light ? "light" : ""}`} data-m="up">{sub}</p>}
      </div>
      {right && <div data-m="up">{right}</div>}
    </div>
  );
}

/** Figma darkens some hero clips; `at` keeps the subject in view when a phone crops the sides. */
const heroes: Record<string, { shade?: string; at?: string; small?: boolean }> = {
  home: { shade: "rgb(12 10 9 / .4)", small: true },
  platform: { small: true },
  failure: { at: "86%", small: true },
  thermal: { at: "88%" },
  chemical: { at: "82%" },
  mechanical: { at: "100%" },
  escure: { at: "60%", small: true },
  industries: { at: "84%" },
  career: { shade: "rgb(0 0 0 / .8)", small: true },
  "career-detail": { shade: "rgb(0 0 0 / .8)", at: "70%", small: true },
  contact: { at: "100%" },
  partners: { shade: "rgb(0 0 0 / .6)", small: true },
  news: { shade: "rgb(0 0 0 / .8)", small: true },
  process: { shade: "linear-gradient(90deg, rgb(12 10 9 / .949), rgb(12 10 9 / .788) 54%, rgb(12 10 9 / .2))", at: "72%" },
  about: {},
};
export function Hero({ title, sub, eyebrow, cta, video, home, wide }: {
  title: string; sub?: string; eyebrow?: string; cta?: ReactNode; video: string; home?: boolean; wide?: boolean;
}) {
  const h = heroes[video];
  return (
    <section className={`hero ${home ? "hero-home" : ""}`}>
      <div className="hero-media" data-hero-media style={{ "--at": h.at, "--shade": h.shade } as React.CSSProperties}>
        <Image src={`/img/hero-${video}.webp`} alt="" fill priority sizes="100vw" quality={85} />
        <HeroVideo name={video} small={h.small} />
      </div>
      <div className="wrap hero-body">
        <h1 data-hero-title>{nl(title)}</h1>
        {eyebrow && <p className="hero-eyebrow" data-hero-item>{eyebrow}</p>}
        {sub && <p className={`hero-sub ${wide ? "wide" : ""}`} data-hero-item>{sub.split("\n").map((p, i) => <span key={i}>{p}</span>)}</p>}
        {cta && <div data-hero-item>{cta}</div>}
      </div>
      {home && <Svg name="hero-pattern" className="hero-mark" />}
    </section>
  );
}

export type Cell = { title: string; text: string; icon?: string };
export function NumGrid({ items, cols, extra }: { items: Cell[]; cols: 2 | 3; extra?: ReactNode }) {
  return (
    <div className={`grid-num c${cols}`} data-m="group">
      {items.map((c, i) => (
        <article className="cell" data-glow key={c.title + i}>
          <div className="cell-top">
            <span className="num">{String(i + 1).padStart(2, "0")}//</span>
            {c.icon && <Svg name={c.icon} />}
          </div>
          <h3>{nl(c.title)}</h3>
          <p>{c.text}</p>
        </article>
      ))}
      {extra && <div className="cell-extra">{extra}</div>}
    </div>
  );
}

export function Table({ head, rows, cols, gold, end }: { head: ReactNode[]; rows: ReactNode[][]; cols: string; gold: number; end?: boolean }) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Data table">
      <table className={end ? "end" : ""} style={{ "--cols": cols } as React.CSSProperties}>
        <thead><tr>{head.map((h, i) => <th scope="col" key={i} className={i >= gold ? "gold" : ""}>{h}</th>)}</tr></thead>
        <tbody data-m="group">
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j} className={j >= gold ? "gold" : ""}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FailCard({ slug, big }: { slug: string; big?: boolean }) {
  const f = failureModes.find((m) => m.slug === slug)!;
  return (
    <Link href={`/applications/${f.slug}`} className={`fcard ${big ? "big" : ""}`}>
      <Image src={f.img} alt="" fill sizes={big ? "(max-width:760px) 100vw, 622px" : "(max-width:760px) 100vw, 406px"} />
      <div className="fcard-text">
        <div>
          <h3>{f.name} ({f.code})</h3>
          <p>Permanent deformation under load</p>
        </div>
        <span className="sq"><Svg name="arrow-diag" /></span>
      </div>
    </Link>
  );
}

export function FailureApps() {
  return (
    <Section tone="cream" className="apps">
      <Head title="Failure Mode Applications" sub="Engineered solutions for specific failure modes." right={<Btn href="/applications">Explore Failure Mode Applications</Btn>} />
      <div className="g3" data-m="group">{failureModes.map((f) => <FailCard slug={f.slug} key={f.slug} />)}</div>
      <div className="combined" data-m="up">
        <div>
          <h3>Combined Failure Mode</h3>
          <p>Failure modes can be combined. Multi-mode solutions are available — see engagement tiers.</p>
        </div>
        <Btn href="/applications#tiers">Explore Tier</Btn>
      </div>
    </Section>
  );
}

const tiers = [
  { t: "Single Failure Mode", s: "One targeted application", n: "Choose one", l: [["tier-thermal", "Thermal Failure"], ["tier-mechanical", "Mechanical Failure"], ["tier-chemical", "Chemical Failure"]] },
  { t: "Double Failure Mode", s: "Combined application stack", n: "Combined any of them", l: [["tier-combined", "Thermal Failure + Mechanical Failure"], ["tier-combined", "Mechanical Failure + Chemical Failure"], ["tier-combined", "Thermal Failure + Chemical Failure"]] },
  { t: "The Wolverine", s: "The polymer that does it all", n: "All three — fully combined", l: [["tier-thermal", "Thermal Failure"], ["tier-mechanical", "Mechanical Failure"], ["tier-chemical", "Chemical Failure"]] },
];
export function Tiers() {
  return (
    <Section id="tiers">
      <Head title={"You Bring the Failure Mode.\nWe Build the Solution."} sub="Choose a single failure mode or combine them. The more your system faces, the more our platform delivers." />
      <div className="g3 tight" data-m="group">
        {tiers.map((t, i) => (
          <article className="tier" data-glow key={t.t}>
            <h3>{t.t}</h3>
            <p className="muted">{t.s}</p>
            <ul>{t.l.map(([ic, x]) => <li key={x}><Svg name={ic} />{x}</li>)}</ul>
            <p className="red">{t.n}</p>
            <div className="tier-foot">
              <div className="chips"><span>SELF-HEALING</span><span>REPROCESSABILITY</span></div>
              <p>Tier {i + 1}</p>
              <Btn href="/contact">Contact Us</Btn>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function ProcessBand() {
  return (
    <Section tone="black" className="band">
      <Head wide={688} title="Applications Process" sub="Manufacturing and lifecycle solutions that work alongside material applications." right={<Btn href="/process">Explore Application Process</Btn>} />
    </Section>
  );
}

const caps = [
  { t: "Thermal Resistance", i: "cap-thermal", d: "Maintains mechanical and chemical integrity under sustained high-temperature conditions, preventing premature degradation in demanding environments." },
  { t: "Wear Resistance", i: "cap-wear" },
  { t: "Corrosion Resistance", i: "cap-corrosion" },
  { t: "Reprocessability", i: "cap-reprocess" },
  { t: "Self-Healing", i: "cap-selfheal" },
];
export function Capabilities() {
  return (
    <Section id="capabilities" className="lift">
      <Head title={"Capabilities are not sold separately applications combine them to solve failure modes."} sub="Our platform seamlessly integrates with current engineering processes, unlocking unprecedented capabilities for thermoset engineering solutions and polymer performance optimization." />
      <div className="caps" data-m="group">
        {caps.map((c) => (
          <article className={`cap ${c.d ? "on" : ""}`} key={c.t}>
            <Svg name={c.i} motion="icon" />
            <div><h3>{c.t}</h3>{c.d && <p>{c.d}</p>}</div>
          </article>
        ))}
        <div className="caps-cta"><Btn href="/contact" tone="red">Start Validation Program</Btn></div>
      </div>
    </Section>
  );
}

const industries = ["AEROSPACE", "AUTOMOTIVE", "ENERGY", "INDUSTRIAL", "MEDICAL", "DEFENSE"];
export function IndustryList({ cta, more }: { cta: string; more?: boolean }) {
  return (
    <Section tone="cream" id="industries">
      <Head title={"Validated Under\nReal-World Duty Cycles."} sub="Each engagement begins with the failure mode, not the material." right={<Btn href="/contact">{cta}</Btn>} />
      <div className="ind">
        {industries.map((n, i) => (
          <article className="ind-row" key={n} id={n.toLowerCase()}>
            <h3 className="ind-name" data-m="up"><span>{String(i + 1).padStart(2, "0")}//</span>{n}</h3>
            <div className="ind-img" data-m="img"><Image src={`/img/ind-${n.toLowerCase()}.webp`} alt={`${n.toLowerCase()} environment`} fill sizes="(max-width:900px) 100vw, 440px" /></div>
            <div className="ind-text" data-m="group">
              <p className="muted">Critical components requiring high reliability and weight efficiency.</p>
              <p className="muted">Common Failure Modes</p>
              <ul>
                <li>Thermal cycling in engine compartments</li>
                <li>Chemical exposure (fuel, hydraulics)</li>
                <li>Vibration and fatigue in structural components</li>
                <li>Dimensional stability under sustained loads</li>
              </ul>
              <div className="codes">
                <Link href="/applications/thermal">FORG</Link><Link href="/applications/chemical">NOWE</Link><Link href="/applications/mechanical">REVN</Link>
              </div>
              {more && <div><Btn href={`/industries#${n.toLowerCase()}`}>Learn More</Btn></div>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function NewsCard({ a, size = "" }: { a: (typeof articles)[number]; size?: string }) {
  return (
    <Link href={`/news/${a.slug}`} className={`ncard ${size}`}>
      <div className="ncard-img"><Image src={a.img} alt="" fill sizes="(max-width:900px) 100vw, 724px" /></div>
      <h3>{a.title}</h3>
      <p className="meta"><span>{a.tag}</span><i /><span>{a.date}</span></p>
    </Link>
  );
}

export function News({ tone = "dark", motor, sub, line }: { tone?: Tone; motor?: boolean; sub?: string; line?: boolean }) {
  const lead = { ...articles[0], img: motor ? "/img/news-motor.webp" : articles[0].img };
  return (
    <Section tone={tone} line={line}>
      <Head title="News & Insights" sub={sub ?? "Each engagement begins with the failure mode, not the material."} right={<Btn href="/news">All News</Btn>} />
      <div className="news" data-m="group">
        <NewsCard a={lead} size="lg" />
        <NewsCard a={articles[4]} size="sm" />
      </div>
    </Section>
  );
}

export function DirectContact() {
  return (
    <div className="direct">
      <h3>DIRECT CONTACT</h3>
      <ul data-m="group">
        {contacts.map((c) => (
          <li key={c.mail}>
            <div><h4>{c.title}</h4><a href={`mailto:${c.mail}`}>{c.mail}</a></div>
            <span className="tag">{c.tag}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const start = {
  short: "Estherm engages through structured validation programs. We work with engineering teams to characterize failure modes, evaluate applicable fit, and continue during low-volume production.",
  mid: "Estherm engages through structured validation programs. We work with engineering teams to characterize failure modes through failure analysis consultation and root cause investigation, evaluate applicable fit, and continue during low-volume production with operational reliability assessment.",
  long: "Estherm engages through structured validation programs. We work with engineering teams to characterize failure modes, conduct failure analysis consultation, evaluate applicable fit, and continue during low-volume production through ongoing operational reliability assessment.",
};
export function StartWith({ copy = "short", line, solid }: { copy?: keyof typeof start; line?: boolean; solid?: boolean }) {
  return (
    <Section line={line} className="start">
      <div className="start-grid">
        <div>
          <h2 data-m="lines">Start With<br />What Is Failing.</h2>
          <p className="sub" data-m="up">{start[copy]}</p>
          {solid ? (
            <div className="solid-row"><Link className="solid" href="/contact">Start Engagement</Link><Link className="solid ghost" href="/partners">Investor Relations</Link></div>
          ) : (
            <div className="btn-row" data-m="up"><Btn href="/partners" tone="gold">Investor Relationship</Btn><i /><Btn href="/contact">Start Engagement</Btn></div>
          )}
        </div>
        <DirectContact />
      </div>
    </Section>
  );
}

export function Split({ img, alt, children, tone, line, flip, overlay, gray }: { img: string; alt: string; children: ReactNode; tone?: Tone; line?: boolean; flip?: boolean; overlay?: ReactNode; gray?: boolean }) {
  return (
    <Section tone={tone} line={line}>
      <div className={`split ${flip ? "flip" : ""}`}>
        <div className={`split-img ${gray ? "gray" : ""}`} data-m="img"><Image src={img} alt={alt} fill sizes="(max-width:900px) 100vw, 622px" />{overlay}</div>
        <div className="split-text">{children}</div>
      </div>
    </Section>
  );
}

/** Left heading with a numbered list on the right; used by Real-World Use, Partnership Opportunities and Production Evolution. */
export function NumList({ title, sub, rows, pattern, bold }: { title: string; sub: string; rows: ReactNode[]; pattern?: string; bold?: boolean }) {
  return (
    <Section tone="cream" className="numlist-sec">
      {pattern && <Svg name={pattern} className={`pat ${pattern}`} motion="pattern" />}
      <div className="numlist">
        <div className="numlist-head">
          <h2 data-m="lines">{nl(title)}</h2>
          <p className="sub" data-m="up">{sub}</p>
        </div>
        <ol>
          {rows.map((r, i) => (
            <li key={i} data-m="up"><span className={bold ? "b" : ""}>{String(i + 1).padStart(2, "0")}//</span><div>{r}</div></li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/** Label on the left, bullets on the right (Facilities, Investment Highlights, Milestones). */
export function DefList({ rows }: { rows: { t: ReactNode; l: string[] }[] }) {
  return (
    <div className="deflist">
      {rows.map((r, i) => (
        <div key={i} data-m="up"><div className="dt">{r.t}</div><ul>{r.l.map((x) => <li key={x}>{x}</li>)}</ul></div>
      ))}
    </div>
  );
}
