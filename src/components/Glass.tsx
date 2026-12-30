"use client";
import { useEffect, useState } from "react";

/* Vertical offsets: neutral in the middle, bending inwards along the lower rim. Same at every x, so any width works. */
const map = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="81"><linearGradient id="g" x2="0" y2="1"><stop offset=".56" stop-color="#808080"/><stop offset=".8" stop-color="#806080"/><stop offset="1" stop-color="#800080"/></linearGradient><rect width="64" height="81" fill="url(#g)"/></svg>',
);
const channels = [["r", 52, "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"], ["g", 46, "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"], ["b", 40, "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"]] as const;

/**
 * Glass sheet behind the navbar. Blur, tint and rim light work in every browser.
 * Only Chromium can bend the page behind an element, so the lens is switched on there alone.
 */
export function Glass() {
  const [lens, setLens] = useState(false);
  useEffect(() => {
    const ua = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData;
    setLens(!!ua?.brands.some((b) => b.brand === "Chromium"));
  }, []);
  return (
    <>
      <i className="glass" data-lens={lens || undefined} aria-hidden />
      {lens && (
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
          <filter id="nav-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feImage href={map} x="0" y="0" width="6000" height="81" preserveAspectRatio="none" result="map" />
            {channels.map(([c, scale, only]) => [
              <feDisplacementMap key={c} in="SourceGraphic" in2="map" scale={scale} xChannelSelector="R" yChannelSelector="G" result={`${c}0`} />,
              <feColorMatrix key={`${c}m`} in={`${c}0`} values={only} result={c} />,
            ])}
            <feBlend in="r" in2="g" mode="screen" result="rg" />
            <feBlend in="rg" in2="b" mode="screen" />
          </filter>
        </svg>
      )}
    </>
  );
}
