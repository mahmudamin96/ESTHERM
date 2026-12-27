"use client";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { gsap, reduced, useGSAP } from "@/lib/gsap";

export function Faq({ items, chevron }: { items: { q: string; a: string }[]; chevron: ReactNode }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map((x, i) => (
        <div key={x.q} data-open={open === i || undefined}>
          <h3><button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}><span>{x.q}</span>{chevron}</button></h3>
          <div className="faq-a" id={`faq-${i}`} inert={open !== i}><p>{x.a}</p></div>
        </div>
      ))}
    </div>
  );
}

const arrowKeys = (e: KeyboardEvent<HTMLElement>, i: number, n: number, set: (i: number) => void) => {
  const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
  if (!d) return;
  e.preventDefault();
  const j = (i + d + n) % n;
  set(j);
  (e.currentTarget.parentElement!.children[j] as HTMLElement).focus();
};

export function Tabs({ labels, panels, head, className = "", name }: { labels: string[]; panels: ReactNode[]; head?: ReactNode; className?: string; name: string }) {
  const [i, set] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useGSAP(() => {
    if (first.current) { first.current = false; return; }
    if (!reduced()) gsap.from(panel.current, { y: 18, opacity: 0, duration: 0.5, clearProps: "all" });
  }, [i]);
  return (
    <>
      <div className={`tabs-row ${className}`}>
        {head}
        <div role="tablist" aria-label={name} className="tabs">
          {labels.map((l, j) => (
            <button key={l} role="tab" type="button" id={`${name}-t${j}`} aria-selected={i === j} aria-controls={`${name}-p`} tabIndex={i === j ? 0 : -1} onClick={() => set(j)} onKeyDown={(e) => arrowKeys(e, j, labels.length, set)}>{l}</button>
          ))}
        </div>
      </div>
      <div ref={panel} role="tabpanel" id={`${name}-p`} aria-labelledby={`${name}-t${i}`}>{panels[i]}</div>
    </>
  );
}

export type Stone = { y: string; big: string; t: string; l: string[] };
export function Milestones({ items, start }: { items: Stone[]; start: number }) {
  const [i, set] = useState(start);
  const box = useRef<HTMLDivElement>(null);
  const prev = useRef(start);
  const m = items[i];
  useGSAP(() => {
    if (prev.current === i || reduced()) return;
    const from = parseInt(items[prev.current].big), to = parseInt(m.big), o = { v: from };
    prev.current = i;
    const y = box.current!.querySelector(".stone-y")!;
    gsap.to(o, { v: to, duration: 0.9, ease: "expo.out", onUpdate: () => { y.textContent = String(Math.round(o.v)); }, onComplete: () => { y.textContent = m.big; } });
    gsap.from(box.current!.querySelectorAll(".stone-t, li"), { y: 22, opacity: 0, stagger: 0.07, duration: 0.6 });
  }, { dependencies: [i] });
  return (
    <div className="stones">
      <div ref={box} id="stone-panel" role="tabpanel" aria-label={m.y} className="stone">
        <h3 className="stone-t">{m.t}</h3>
        <p className="stone-y">{m.big}</p>
        <ul>{m.l.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
      <div role="tablist" aria-label="Milestone year" className="stone-tabs">
        {items.map((x, j) => (
          <button key={x.y} role="tab" type="button" aria-selected={i === j} aria-controls="stone-panel" tabIndex={i === j ? 0 : -1} onClick={() => set(j)} onKeyDown={(e) => arrowKeys(e, j, items.length, set)}>{x.y}</button>
        ))}
      </div>
    </div>
  );
}

/** Server-rendered cards are passed in; this only filters and pages them. */
export function NewsList({ cards, arrow }: { cards: { kind: string; node: ReactNode }[]; arrow: ReactNode }) {
  const [f, setF] = useState("all");
  const [n, setN] = useState(4);
  const grid = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const list = cards.filter((c) => f === "all" || c.kind === f);
  useGSAP(() => {
    if (first.current) { first.current = false; return; }
    if (!reduced()) gsap.from(grid.current!.children, { y: 40, opacity: 0, stagger: 0.08, duration: 0.7, clearProps: "all" });
  }, [f]);
  return (
    <>
      <div className="tabs" role="group" aria-label="Filter news">
        {[["all", "All"], ["article", "Articles"], ["case-study", "Case Studies"]].map(([k, l]) => (
          <button key={k} type="button" aria-pressed={f === k} onClick={() => { setF(k); setN(4); }}>{l}</button>
        ))}
      </div>
      <div className="news-grid" ref={grid}>{list.slice(0, n).map((c) => c.node)}</div>
      {n < list.length && <div className="center"><button type="button" className="btn" onClick={() => setN(n + 4)}><span>Load More</span><span className="btn-arrow">{arrow}{arrow}</span></button></div>}
    </>
  );
}

export function ReadMore({ label, children }: { label: string; children: ReactNode }) {
  const [o, set] = useState(false);
  return o ? <>{children}</> : <button type="button" className="more" onClick={() => set(true)}>{label}</button>;
}
