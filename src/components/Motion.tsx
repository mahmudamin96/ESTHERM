"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap, reduced, ScrollTrigger, splashDone, SplitText, useGSAP } from "@/lib/gsap";

const toHash = (lenis: Lenis | null, hash: string) => {
  const t = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!t) return false;
  if (lenis) lenis.scrollTo(t, { duration: 1.2 });
  else t.scrollIntoView();
  return true;
};

/**
 * One place for site motion. Markup opts in with data attributes:
 *   data-m="lines | up | group | img | icon | pattern | count | bar | draw"
 */
export function Motion() {
  const path = usePathname();
  const router = useRouter();
  const lenis = useRef<Lenis | null>(null);
  const covered = useRef(false);
  /* Scroll position per page, so Back and Forward return to where the visitor was */
  const seen = useRef(new Map<string, number>());
  const here = useRef(path);
  const popped = useRef(false);

  /* Smooth scrolling and page transitions */
  useEffect(() => {
    const still = reduced();
    let l: Lenis | null = null;
    const tick = (t: number) => l?.raf(t * 1000);
    if (!still) {
      l = new Lenis({ lerp: 0.12, prevent: (n) => n.closest("[data-lenis-prevent]") !== null });
      lenis.current = l;
      l.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    let failsafe: ReturnType<typeof setTimeout>;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target || a.hasAttribute("download")) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin) return;
      if (u.pathname === location.pathname) {
        if (u.hash && document.getElementById(u.hash.slice(1))) {
          e.preventDefault(); e.stopPropagation();
          history.pushState(null, "", u.hash);
          toHash(l, u.hash);
        }
        return;
      }
      if (still) return;
      e.preventDefault(); e.stopPropagation();
      if (covered.current) return;
      seen.current.set(here.current, scrollY);
      covered.current = true;
      l?.stop();
      window.dispatchEvent(new Event("nav:close"));
      gsap.timeline()
        .set(".wipe", { display: "block" })
        .fromTo(".wipe i", { yPercent: 100 }, { yPercent: 0, duration: 0.55, ease: "expo.inOut", stagger: 0.07 })
        .fromTo(".wipe .svg", { opacity: 0, rotation: -60 }, { opacity: 1, rotation: 0, duration: 0.35 }, 0.3)
        .add(() => {
          router.push(u.pathname + u.search + u.hash, { scroll: false });
          failsafe = setTimeout(() => uncover(), 6000);
        });
    };
    const uncover = () => {
      clearTimeout(failsafe);
      if (!covered.current) return;
      covered.current = false;
      l?.start();
      gsap.timeline({ onComplete: () => { gsap.set(".wipe", { display: "none" }); } })
        .to(".wipe .svg", { opacity: 0, duration: 0.2 })
        .to(".wipe i", { yPercent: -100, duration: 0.6, ease: "expo.inOut", stagger: { each: 0.07, from: "end" } }, 0.05);
    };
    const onPop = () => {
      if (location.pathname === here.current) return;
      seen.current.set(here.current, scrollY);
      popped.current = true;
      l?.stop();
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("wipe:out", uncover);
    document.addEventListener("click", onClick, true);

    const glow = (e: PointerEvent) => {
      const g = (e.target as Element).closest?.<HTMLElement>("[data-glow]");
      if (!g) return;
      const r = g.getBoundingClientRect();
      g.style.setProperty("--mx", `${e.clientX - r.left}px`);
      g.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", glow, { passive: true });

    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("wipe:out", uncover);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointermove", glow);
      gsap.ticker.remove(tick);
      l?.destroy();
      lenis.current = null;
    };
  }, [router]);

  /* Per-page animation */
  useGSAP(() => {
    const html = document.documentElement;
    const wasCovered = covered.current;
    const back = popped.current && !wasCovered;
    popped.current = false;
    here.current = path;
    if (wasCovered) {
      window.scrollTo(0, 0);
      lenis.current?.scrollTo(0, { immediate: true, force: true });
    }
    const after = () => {
      html.classList.remove("motion");
      ScrollTrigger.refresh();
      if (back) {
        const y = seen.current.get(path) ?? 0;
        const go = () => { window.scrollTo(0, y); lenis.current?.scrollTo(y, { immediate: true, force: true }); };
        go();
        requestAnimationFrame(() => { go(); lenis.current?.start(); });
      } else if (location.hash) setTimeout(() => toHash(lenis.current, location.hash), wasCovered ? 450 : 100);
    };
    if (reduced()) return after();

    const main = document.querySelector("main")!;
    const all = <T extends Element = HTMLElement>(s: string) => Array.from(main.querySelectorAll<T>(s));
    const at = (trigger: Element, start = "top 86%") => ({ trigger, start, once: true });
    const splits: SplitText[] = [];
    let dead = false;

    /* Hero */
    const media = main.querySelector<HTMLElement>("[data-hero-media]");
    const title = main.querySelector<HTMLElement>("[data-hero-title]");
    const items = all("[data-hero-item]");
    const intro = gsap.timeline({ paused: true });
    gsap.set([title, items].flat().filter(Boolean), { visibility: "visible" });
    if (title) {
      const s = SplitText.create(title, { type: "lines,chars", mask: "lines", linesClass: "ln", aria: "auto" });
      splits.push(s);
      intro.from(s.chars, { yPercent: 115, rotateZ: 4, duration: 1.1, ease: "expo.out", stagger: { amount: 0.45 } }, 0);
    }
    if (items.length) intro.from(items, { y: 28, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.45);
    if (media) {
      const inner = media.firstElementChild!;
      intro.fromTo(media, { scale: 1.18 }, { scale: 1, duration: 1.9, ease: "expo.out" }, 0);
      gsap.to(inner, { scale: 1.07, duration: 14, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(media, { yPercent: 16, ease: "none", scrollTrigger: { trigger: media.parentElement!, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hero-body", { yPercent: -10, opacity: 0.15, ease: "none", scrollTrigger: { trigger: media.parentElement!, start: "center top", end: "bottom top", scrub: true } });
    }
    const mark = all<SVGPathElement>(".hero-mark path");
    if (mark.length) intro.from(mark, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", stagger: 0.1, duration: 0.9 }, 0.7);

    if (wasCovered) {
      /* Outside this GSAP context, so leaving the page does not revert the cover */
      setTimeout(() => window.dispatchEvent(new Event("wipe:out")));
      intro.delay(0).play(0).pause();
      gsap.delayedCall(0.3, () => intro.play());
    } else splashDone().then(() => { if (!dead) intro.play(); });

    /* Headlines rise line by line */
    all('[data-m="lines"]').forEach((el) => {
      splits.push(SplitText.create(el, {
        type: "lines", mask: "lines", linesClass: "ln", autoSplit: true,
        onSplit: (s) => gsap.from(s.lines, { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.09, scrollTrigger: at(el) }),
      }));
    });

    all('[data-m="up"]').forEach((el) => gsap.from(el, { y: 32, autoAlpha: 0, clearProps: "transform", scrollTrigger: at(el, "top 90%") }));

    all('[data-m="group"]').forEach((el) =>
      gsap.from(el.children, { y: 44, autoAlpha: 0, stagger: 0.09, clearProps: "transform", scrollTrigger: at(el) }));

    /* Images: aperture opening, then slow drift while in view */
    all('[data-m="img"]').forEach((el) => {
      const img = el.querySelector("img");
      gsap.fromTo(el, { clipPath: "inset(18% 12% 18% 12% round 8px)" }, { clipPath: "inset(0% 0% 0% 0% round 8px)", duration: 1.2, ease: "expo.out", scrollTrigger: at(el) });
      if (img) gsap.fromTo(img, { scale: 1.16, yPercent: -4 }, { scale: 1.08, yPercent: 4, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    all('[data-m="icon"]').forEach((el) =>
      gsap.from(el, { scale: 0.4, rotation: -90, autoAlpha: 0, duration: 1.2, ease: "back.out(1.6)", scrollTrigger: at(el) }));

    /* Tri-star field: bonds snap on, then turn with the scroll */
    all('[data-m="pattern"]').forEach((el) => {
      const p = el.querySelectorAll("path");
      gsap.set(p, { transformOrigin: "50% 50%" });
      gsap.timeline({ scrollTrigger: at(el, "top 80%") })
        .from(p, { scale: 0, duration: 0.9, ease: "back.out(2.2)", stagger: { amount: 0.8, from: "random" } });
      gsap.to(p, { rotation: 120, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1.2 } });
    });

    all('[data-m="draw"]').forEach((el) =>
      gsap.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 65%", scrub: 0.6 } }));

    all('[data-m="count"]').forEach((el) => {
      const end = Number(el.dataset.to), o = { v: 0 };
      gsap.to(o, { v: end, duration: 1.5, scrollTrigger: at(el), onStart: () => { el.textContent = "0"; }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
    });
    all('[data-m="bar"]').forEach((el) => gsap.from(el, { scaleX: 0, duration: 1.5, ease: "expo.out", scrollTrigger: at(el) }));

    /* Marquee speeds up with the scroll */
    all(".marquee-track").forEach((el) => {
      const loop = gsap.to(el, { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
      ScrollTrigger.create({
        trigger: el, start: "top bottom", end: "bottom top",
        onUpdate: (s) => {
          gsap.to(loop, { timeScale: 1 + Math.min(5, Math.abs(s.getVelocity()) / 350), duration: 0.3, overwrite: true });
          gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.3 });
        },
      });
    });

    /* Footer wordmark */
    const foot = document.querySelector(".foot-logo");
    if (foot) gsap.from(foot.querySelectorAll("path"), { yPercent: 60, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.05, scrollTrigger: at(foot, "top 95%") });

    after();
    return () => { dead = true; splits.forEach((s) => s.revert()); };
  }, { dependencies: [path], revertOnUpdate: true });

  return null;
}

export function Wipe({ children }: { children: React.ReactNode }) {
  return <div className="wipe" aria-hidden><i /><i />{children}</div>;
}
