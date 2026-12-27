import type { Metadata } from "next";
import Image from "next/image";
import { Btn, Section, StartWith } from "@/components/ui";
import { Svg } from "@/components/Svg";
import { articles, featured, site } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };
const all = [{ ...featured, tag: "", kind: "case-study" as const }, ...articles];
export const dynamicParams = false;
export const generateStaticParams = () => all.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const a = all.find((x) => x.slug === slug)!;
  return { title: a.title, openGraph: { images: [a.img] } };
}

export default async function Article({ params }: P) {
  const { slug } = await params;
  const a = all.find((x) => x.slug === slug)!;
  const full = slug === featured.slug;
  const url = encodeURIComponent(`${site.url}/news/${slug}`);
  return (
    <>
      <section className="sec dark art-head">
        <div className="wrap art-grid">
          <div>
            <p className="kick"><b>{a.kind === "article" ? "ARTICLE" : "CASE STUDY"}</b><span>{a.date.toUpperCase()}</span></p>
            <h1 className="h2" data-hero-title>{a.title}</h1>
            {full && <div className="art-intro" data-hero-item><p>Deadlines were missed due to poor coordination and unclear accountability. This led to financial risks and declining client trust.</p>
              <div className="author"><Image src="/img/author.webp" alt="" width={75} height={75} /><p><b>John Kowalski</b>— CEO &amp; Co-Founder</p></div></div>}
          </div>
          <div className="art-img" data-hero-item><Image src={a.img} alt="" fill priority sizes="(max-width:900px) 100vw, 604px" /></div>
        </div>
      </section>
      {full ? (
        <div className="sec dark line art">
          <div className="wrap art-body">
            <article>
              <section id="challenge">
                <p className="lead">StellarTech, a prominent aerospace manufacturer, encountered significant hurdles in its global supply chain. These included frequent delays, inconsistent data, and diffuse responsibility, posing considerable risks to its financial stability and brand image.</p>
                <p className="mid">Missed deadlines were common due to inconsistent data and inadequate coordination among international facilities. Accountability suffered from a lack of performance transparency, resulting in increased financial exposure and diminished client confidence, jeopardizing future agreements.</p>
                <div className="art-fig" data-m="img"><Image src="/img/news-detail.webp" alt="Red power cables" fill sizes="(max-width:900px) 100vw, 778px" /></div>
              </section>
              <section id="approach"><h2>ATSP employed a tailored, step-by-step strategy.</h2><p>Our approach guaranteed precision at each stage: from an initial assessment to pinpoint inefficiencies, through exact KPI establishment, to implementation phases reinforced by real-time monitoring. Every stage concluded with defined checkpoints, minimizing ambiguity and fostering team responsibility. We created forecasting algorithms to detect potential supply issues early, generated heatmaps of vendor vulnerabilities, and modeled scenarios for renegotiating terms. Regular, open dashboards provided leaders with current, unbiased insights for immediate action.</p></section>
              <section id="data"><h2>From disarray to quantifiable results.</h2><p>Within a half-year, StellarTech realized a 94% on-schedule completion rate, an 87% enhancement in operational output, and a 63% drop in major hazards. Openness was enhanced across all echelons, from field personnel to executive management.</p>
                <p>We created forecasting algorithms to detect potential supply issues early, generated heatmaps of vendor vulnerabilities, and modeled scenarios for renegotiating terms. Regular, open dashboards provided leaders with current, unbiased insights for immediate action.</p></section>
              <section id="results"><p>The quantifiable gains not only stabilized operations but also opened avenues for expansion. StellarTech landed two significant international deals and decreased its insurance costs, as risk evaluations markedly improved. Organizationally, executives felt empowered to pursue growth with assurance.</p>
                <div className="art-fig gray" data-m="img"><Image src="/img/news-motor-full.webp" alt="Electric motor" fill sizes="(max-width:900px) 100vw, 778px" /></div></section>
              <section id="success"><h2>Restoring confidence and stimulating advancement.</h2><p>The quantifiable gains not only stabilized operations but also opened avenues for expansion. StellarTech landed two significant international deals and decreased its insurance costs, as risk evaluations markedly improved. Organizationally, executives felt empowered to pursue growth with assurance.</p>
                <p>Our approach guaranteed precision at each stage: from an initial assessment to pinpoint inefficiencies, through exact KPI establishment, to implementation phases reinforced by real-time monitoring. Every stage concluded with defined checkpoints, minimizing ambiguity and fostering team responsibility.</p>
                <p>We created forecasting algorithms to detect potential supply issues early, generated heatmaps of vendor vulnerabilities, and modeled scenarios for renegotiating terms. Regular, open dashboards provided leaders with current, unbiased insights for immediate action.</p>
                <p>Our approach guaranteed precision at each stage: from an initial assessment to pinpoint inefficiencies, through exact KPI establishment, to implementation phases reinforced by real-time monitoring. Every stage concluded with defined checkpoints, minimizing ambiguity and fostering team responsibility.</p>
                <p>We created forecasting algorithms to detect potential supply issues early, generated heatmaps of vendor vulnerabilities, and modeled scenarios for renegotiating terms. Regular, open dashboards provided leaders with current, unbiased insights for immediate action.</p></section>
            </article>
            <aside>
              <nav aria-label="In this article">{[["Challenge", "challenge"], ["Approach", "approach"], ["DATA INSIGHTS", "data"], ["RESULTS", "results"], ["CLIENT SUCCESS", "success"]].map(([t, h]) => <a key={h} href={`#${h}`}>{t}</a>)}</nav>
              <div className="share"><span>SHARE IT</span>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook"><Svg name="share-facebook" /></a>
                <a href="https://medium.com/p/import" target="_blank" rel="noreferrer" aria-label="Import to Medium"><Svg name="share-medium" /></a>
                <a href={`https://x.com/intent/post?url=${url}`} target="_blank" rel="noreferrer" aria-label="Share on X"><Svg name="share-2" /></a></div>
            </aside>
          </div>
        </div>
      ) : (
        <Section className="art"><p className="lead">The full story will be published here soon.</p><Btn href="/news">All News</Btn></Section>
      )}
      <StartWith line />
    </>
  );
}
