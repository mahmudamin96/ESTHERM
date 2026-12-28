"use client";
import { useEffect, useRef } from "react";
import { reduced } from "@/lib/gsap";

/**
 * Silent background loop. It fades in over the opening frame once it is really playing,
 * pauses while off screen, and never starts for visitors who prefer reduced motion or are saving data.
 */
export function HeroVideo({ name, small }: { name: string; small?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current!;
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced() || saving) return;
    v.muted = true;
    v.src = `/video/${name}${small && matchMedia("(max-width: 900px)").matches ? "-sm" : ""}.mp4`;
    const show = () => { v.dataset.on = ""; };
    v.addEventListener("playing", show, { once: true });
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => {
      io.disconnect();
      v.removeEventListener("playing", show);
      v.pause();
      v.removeAttribute("src");
      v.load();
    };
  }, [name, small]);

  return <video ref={ref} muted loop playsInline preload="auto" aria-hidden tabIndex={-1} disablePictureInPicture />;
}
