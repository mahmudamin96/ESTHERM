"use client";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const COUNT = 22;

/**
 * Scattered tri-star molecules bond into the Estherm mark, the wordmark rises, then the curtain lifts.
 * Plays once per browser session; add ?splash to any URL to replay it.
 */
export function Splash({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = root.current!;
    const html = document.documentElement;
    if (html.classList.contains("no-splash")) return;

    const paths = Array.from(el.querySelectorAll<SVGPathElement>(".splash-logo path"));
    const brackets = paths.slice(0, 3);
    const star = paths[3];
    const letters = paths.slice(4).sort((a, b) => a.getBBox().x - b.getBBox().x);
    const svg = star.ownerSVGElement!.getBoundingClientRect();
    const k = svg.width / 150;
    const cx = svg.left + 16.1 * k;
    const cy = svg.top + 17.4 * k;

    const field = el.querySelector<HTMLElement>(".splash-field")!;
    const atoms = Array.from({ length: COUNT }, (_, i) => {
      const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      s.setAttribute("viewBox", "6 8 20.4 18");
      s.appendChild(star.cloneNode());
      field.appendChild(s);
      const a = (i / COUNT) * Math.PI * 2 + gsap.utils.random(-0.2, 0.2);
      const r = gsap.utils.random(0.18, 0.52);
      gsap.set(s, {
        x: innerWidth / 2 + Math.cos(a) * r * innerWidth,
        y: innerHeight / 2 + Math.sin(a) * r * innerHeight,
        xPercent: -50, yPercent: -50, rotation: gsap.utils.random(-180, 180), scale: 0,
        width: gsap.utils.random(18, 46),
      });
      return s;
    });

    const count = { v: 0 };
    const out = el.querySelector(".splash-count")!;
    const finish = () => {
      try { sessionStorage.setItem("estherm-splash", "1"); } catch {}
      html.classList.add("no-splash");
      gsap.set(el, { display: "none" });
    };

    gsap.set(letters, { yPercent: 130, opacity: 0 });
    gsap.set(star, { scale: 0, rotation: -120, transformOrigin: "50% 55%" });
    gsap.set(brackets, { opacity: 0 });
    gsap.set(el.querySelector(".splash-logo"), { autoAlpha: 1 });

    gsap.timeline({ onComplete: finish })
      .to(count, { v: 100, duration: 2, ease: "power2.inOut", onUpdate: () => { out.textContent = String(Math.round(count.v)).padStart(3, "0"); } }, 0)
      .to(el.querySelector(".splash-bar i"), { scaleX: 1, duration: 2, ease: "power2.inOut" }, 0)
      .to(atoms, { scale: 1, rotation: "+=60", duration: 0.7, ease: "back.out(2)", stagger: { each: 0.018, from: "random" } }, 0.05)
      .to(atoms, { x: cx, y: cy, rotation: "+=300", scale: 0.15, duration: 0.85, ease: "power3.in", stagger: { each: 0.012, from: "random" } }, 0.7)
      .to(atoms, { opacity: 0, duration: 0.1 }, 1.72)
      .to(star, { scale: 1, rotation: 0, duration: 0.8, ease: "elastic.out(1,0.6)" }, 1.55)
      .fromTo(star, { fill: "#FF073B" }, { fill: "#F2E9E3", duration: 0.7, ease: "none" }, 1.65)
      .fromTo(brackets, { x: (i) => [0, 14, -14][i], y: (i) => [-14, 8, 8][i] }, { x: 0, y: 0, opacity: 1, duration: 0.7, ease: "expo.out", stagger: 0.05 }, 1.62)
      .to(letters, { yPercent: 0, opacity: 1, duration: 0.7, ease: "expo.out", stagger: 0.04 }, 1.8)
      .to([el.querySelector(".splash-foot"), el.querySelector(".splash-logo")], { opacity: 0, y: -40, duration: 0.45, ease: "power2.in" }, 2.85)
      .add(() => window.dispatchEvent(new Event("splash:done")), 3.15)
      .to(el.querySelector(".splash-a"), { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, 3)
      .to(el.querySelector(".splash-b"), { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, 3.1);
    return () => field.replaceChildren();
  }, { scope: root });

  return (
    <div className="splash" ref={root} aria-hidden>
      <div className="splash-b" />
      <div className="splash-a" />
      <div className="splash-field" />
      <div className="splash-logo">{children}</div>
      <div className="splash-foot">
        <span>WE ENGINEER AGAINST FAILURE</span>
        <span className="splash-bar"><i /></span>
        <span className="splash-count">000</span>
      </div>
    </div>
  );
}
