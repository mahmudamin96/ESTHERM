import { readFileSync } from "node:fs";
import { join } from "node:path";
import { useId } from "react";

const cache = new Map<string, string>();

/** Inlines a Figma-exported SVG so its paths can be animated. Ids are made unique per use. */
export function Svg({ name, className, motion }: { name: string; className?: string; motion?: string }) {
  const id = useId().replace(/[^\w-]/g, "");
  if (!cache.has(name)) cache.set(name, readFileSync(join(process.cwd(), "public/svg", `${name}.svg`), "utf8"));
  const html = cache
    .get(name)!
    .replace(/ id="([^"]+)"/g, (_, x) => (/^(clip|mask|paint|filter|stroke|path)/.test(x) ? ` id="${id}${x}"` : ""))
    .replace(/url\(#/g, `url(#${id}`)
    .replace(/href="#/g, `href="#${id}`);
  return <span aria-hidden className={`svg ${className ?? ""}`} data-m={motion} dangerouslySetInnerHTML={{ __html: html }} />;
}
