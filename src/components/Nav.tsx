"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, reduced } from "@/lib/gsap";
import { Glass } from "./Glass";

type Menu = "app" | "about";
const menus = {
  app: {
    label: "Application", root: "/applications", match: ["/applications", "/process"], img: "/img/menu-app.webp",
    text: "ClearSpend makes spend control and expense management easier, because every dollar counts.",
    cols: [
      { t: "Failure Mode Applications", href: "/applications", l: [["THERMAL FAILURE", "/applications/thermal"], ["CHEMICAL FAILURE", "/applications/chemical"], ["MECHANICAL FAILURE", "/applications/mechanical"]] },
      { t: "Applications Process", href: "/process", l: [["Coat", "/process#coating"], ["Spray", "/process#spray"], ["Powder", "/process#powder"]] },
    ],
  },
  about: {
    label: "About", root: "/about", match: ["/about", "/careers"], img: "/img/menu-about.webp",
    text: "We are polymer chemists and process engineers solving real-world failure modes through systematic materials development.",
    cols: [{ t: "About", href: "/about", l: [["Estherm", "/about"], ["Career", "/careers"]] }],
  },
} as const;
const links: ({ href: string; label: string } | Menu)[] = [
  { href: "/platform", label: "Platform" }, "app", { href: "/industries", label: "Industries" },
  { href: "/partners", label: "Partners & Investors" }, "about", { href: "/contact", label: "Contact" },
];

export function Nav({ logo, arrow, patterns }: { logo: ReactNode; arrow: ReactNode; patterns: Record<Menu, ReactNode> }) {
  const path = usePathname();
  const [open, setOpen] = useState<Menu | null>(null);
  const [mobile, setMobile] = useState(false);
  const [state, setState] = useState("top");
  const root = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const active = (m: readonly string[]) => m.some((x) => path.startsWith(x));

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      if (Math.abs(y - last) < 6 && y > 40) return;
      setState(y < 40 ? "top" : y > last && y > 300 ? "hidden" : "filled");
      if (y > last + 20) setOpen(null);
      last = y;
    };
    const close = () => { setOpen(null); setMobile(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(null); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("nav:close", close);
    addEventListener("keydown", key);
    addEventListener("pointerdown", outside);
    return () => {
      removeEventListener("scroll", onScroll); removeEventListener("nav:close", close);
      removeEventListener("keydown", key); removeEventListener("pointerdown", outside);
    };
  }, []);
  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  useEffect(() => { document.documentElement.classList.toggle("locked", mobile); }, [mobile]);

  useEffect(() => {
    if (!open || reduced()) return;
    const el = root.current!.querySelector(`#menu-${open}`)!;
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("[data-mi]"), { y: 20, opacity: 0, duration: 0.5, stagger: 0.04, delay: 0.08 });
      gsap.fromTo(el.querySelectorAll(".pattern-menu path"), { scale: 0, rotation: -90, transformOrigin: "50% 50%" }, { scale: 1, rotation: 0, duration: 0.7, ease: "back.out(2)", stagger: { amount: 0.4, from: "random" } });
    });
    return () => ctx.revert();
  }, [open]);

  const hover = (m: Menu | null) => ({
    onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === "mouse") { clearTimeout(timer.current); if (m) setOpen(m); } },
    onPointerLeave: (e: React.PointerEvent) => { if (e.pointerType === "mouse") timer.current = setTimeout(() => setOpen(null), 180); },
  });

  return (
    <header ref={root} className={`nav ${mobile ? "filled menu-open" : state}`}>
      <Glass />
      <div className="wrap nav-row">
        <Link href="/" className="nav-logo" aria-label="Estherm home">{logo}</Link>
        <nav aria-label="Main" className="nav-links">
          {links.map((l) => typeof l === "string" ? (
            <button key={l} type="button" aria-expanded={open === l} aria-controls={`menu-${l}`} data-current={active(menus[l].match) || undefined}
              onClick={(e) => setOpen(open === l && e.detail === 0 ? null : l)} {...hover(l)}>
              {menus[l].label}<i className="pm" />
            </button>
          ) : (
            <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined} data-current={path === l.href || undefined}>{l.label}</Link>
          ))}
        </nav>
        <button type="button" className="burger" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile(!mobile)}><i /><i /></button>
      </div>

      {(["app", "about"] as const).map((k) => {
        const m = menus[k];
        return (
          <div key={k} id={`menu-${k}`} className="mega" data-open={open === k || undefined} inert={open !== k} {...hover(k)}>
            <div className="mega-in">
              <div className="mega-pat">{patterns[k]}</div>
              <div className="mega-intro" data-mi>
                <p className="mega-t">{k === "app" ? "Application" : "Estherm"}</p>
                <p className="mega-d">{m.text}</p>
                <Image src={m.img} alt="" width={292} height={145} loading="eager" fetchPriority="low" />
              </div>
              {m.cols.map((c) => (
                <div className="mega-col" key={c.t}>
                  <Link href={c.href} className="mega-h" data-mi>{c.t}</Link>
                  <ul>{c.l.map(([t, h]) => <li key={h} data-mi><Link href={h} data-current={path === h || undefined}>{arrow}<span>{t}</span></Link></li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      <div id="mobile-menu" className="mob" data-open={mobile || undefined} inert={!mobile} data-lenis-prevent>
        {links.map((l, i) => typeof l === "string" ? (
          <details key={l} style={{ "--i": i } as React.CSSProperties}>
            <summary>{menus[l].label}<i className="pm" /></summary>
            {menus[l].cols.map((c) => (
              <div key={c.t}>{l === "app" && <Link href={c.href} className="mob-h">{c.t}</Link>}{c.l.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</div>
            ))}
          </details>
        ) : <Link key={l.href} href={l.href} style={{ "--i": i } as React.CSSProperties}>{l.label}</Link>)}
      </div>
    </header>
  );
}
