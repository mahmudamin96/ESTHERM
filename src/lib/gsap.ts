"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
gsap.defaults({ ease: "power3.out", duration: 0.9 });

export const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Resolves once the splash screen has left (immediately when it is not shown). */
export const splashDone = () =>
  new Promise<void>((res) => {
    if (document.documentElement.classList.contains("no-splash")) return res();
    window.addEventListener("splash:done", () => res(), { once: true });
  });

export { gsap, ScrollTrigger, SplitText, useGSAP };
