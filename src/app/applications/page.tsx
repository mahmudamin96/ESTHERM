import type { Metadata } from "next";
import { Btn, FailureApps, Head, Hero, News, Section, StartWith, Tiers } from "@/components/ui";
import { Svg } from "@/components/Svg";

export const metadata: Metadata = { title: "Failure Mode Applications", description: "Each application is engineered against a specific failure mode: thermal, mechanical, or chemical." };

const modes = [
  { t: "Thermal", i: "fail-thermal", d: "Deformation from prolonged exposure to heat. Elevated temperatures can cause creep, reduced strength, and premature failure in structural components during thermal stress testing." },
  { t: "Mechanical", i: "fail-mechanical", d: "Material fatigue from sustained stress or impact. Cyclic loading causes crack initiation and propagation, leading to structural failure and requiring fatigue analysis." },
  { t: "Chemical", i: "fail-chemical", d: "Molecular breakdown and bond disruption from corrosive agents. Material properties degrade, leading to swelling, dissolution, or embrittlement through corrosion analysis." },
];

export default function Applications() {
  return (
    <>
      <Hero img="/img/hero-failure.webp" title={"PERFORMANCE\nUNDER FAILURE"} sub="Each application is engineered against a specific failure mode—thermal, mechanical, or chemical combining platform capabilities to deliver dependable performance through advanced failure analysis and reliability testing." cta={<Btn href="#framework">Explore Application</Btn>} />
      <Section id="framework">
        <Head title="Failure Mode Framework" sub="Four primary failure mechanisms addressed by material applications and reliability engineering strategies." />
        <div className="grid-num c3 frame" data-m="group">
          {modes.map((m, i) => (
            <article className="cell" data-glow key={m.t}><div className="cell-top"><span className="num">0{i + 1}//</span><Svg name={m.i} /></div><h3>{m.t}</h3><p>{m.d}</p></article>
          ))}
        </div>
        <Svg name="converge" className="converge" motion="draw" />
        <article className="cell combined-cell" data-glow data-m="up">
          <div className="cell-top"><span className="num">01//+02//+03//</span><Svg name="fail-combined" /></div>
          <h3>Combined</h3>
          <p>Combined with thermal and mechanical, chemical exposure accelerates fatigue. Address with robust materials, protective coatings, and failure prevention methods.</p>
        </article>
      </Section>
      <FailureApps />
      <Tiers />
      <News line />
      <StartWith />
    </>
  );
}
