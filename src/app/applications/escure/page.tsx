import type { Metadata } from "next";
import Image from "next/image";
import { Btn, FailureApps, Head, Hero, News, NumGrid, Section, Split, StartWith, Table } from "@/components/ui";
import { Faq } from "@/components/interactive";
import { Svg } from "@/components/Svg";
import { faq } from "@/lib/faq";

export const metadata: Metadata = { title: "EsCure", description: "ATSP Innovations' patented epoxy-curing technology platform: extended working time with heat-activated cure." };

const steps = [
  ["Combine the system", "EsCure systems combine an epoxy resin with an aromatic polyester curing agent."],
  ["Tailor material properties", "Resin selection and formulation tailor the cured material’s thermal, mechanical, and processing properties."],
  ["Extend the working window", "Uncatalyzed formulations offer extended working time after mixing, allowing flexibility in preparation and handling."],
  ["Control curing kinetics", "Catalyst selection and cure temperature tune the response from extended gel time to rapid, heat-activated gelation."],
];
const uses = [
  ["Out-of-Tolerance Components", "Parts that have warped or dimensionally shifted during cure or service can be corrected to spec without scrapping."],
  ["Prototype Iteration", "Rapid geometry iteration without re-tooling: form, correct, validate — collapsing weeks of lead time into hours."],
  ["Field Repair Scenarios", "In-situ ARCO corrections eliminate disassembly, enabling on-site repairs for installed aerospace and industrial components."],
  ["High-Value Part Recovery", "For components where replacement cost exceeds correction cost by 10× or more, ARCO is the economically rational choice."],
];

export default function EsCure() {
  return (
    <>
      <Hero img="/img/hero-escure.webp" title="EsCure" cta={<Btn href="/contact">Start Validation Program</Btn>} sub={"EsCure is ATSP Innovations’ novel patented epoxy-curing technology platform, developed to help manufacturers balance extended working time with heat-activated cure. Built on aromatic polyester chemistry, EsCure provides a formulation approach for connecting material handling, processing requirements, and finished-part performance.\nThe platform targets epoxy systems for composite manufacturing, molded components, adhesives, coatings, and electrical applications. ATSP works with customers to select the curing-agent format, epoxy resin, and processing conditions appropriate for their application.\nFrom maintaining a workable resin bath to developing a responsive heated cure, EsCure starts with the needs of your manufacturing process."} />
      <Section>
        <h2 data-m="lines">How EsCure Systems Work</h2>
        <p className="sub big" data-m="up">EsCure systems combine an epoxy resin with an aromatic polyester curing agent.</p>
        <div className="how">
          <ol data-m="group">{steps.map(([t, d], i) => <li key={t}><span>0{i + 1}//</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol>
          <div className="mix" data-m="up">
            <div className="mix-top"><h3>EsCure Epoxy Systems</h3><small>A + B</small></div>
            <div className="mix-row">
              <div><h4>Epoxy resin</h4><small>RESIN</small><Svg name="drum" /><p>Selected for application performance</p></div>
              <b>+</b>
              <div><h4>EsCure curing agent</h4><small>AROMATIC POLYESTER</small><Svg name="drum" /><p>Formulated for working time and cure</p></div>
            </div>
            <div className="mix-heat"><Svg name="heat" /><div><small>HEAT ACTIVATION</small><p>Heat activates the curing reaction</p></div></div>
          </div>
        </div>
      </Section>
      <Section line>
        <Head wide={890} title={"More control in processing.\nMore possibilities in performance."} sub="Engineered for demanding industrial formulations, EsCure delivers precise cure-rate control and reduced cycle times. Gain unmatched thermal stability, chemical resistance, and long-term durability across critical applications." />
        <h3 className="grid-title">Operational advantages</h3>
        <NumGrid cols={3} items={[
          { title: "Extended\nWorking Time", text: "Develop formulations with a long working window for mixing, fiber impregnation, and forming before heated cure" },
          { title: "Controlled\nRapid Cure", text: "Balance processing stability with heat-activated cure, tailoring the formulation and thermal cycle to production needs." },
          { title: "Storage\nFlexibility", text: "Explore ambient-storage formulations to simplify material handling and reduce refrigeration requirements, subject to grade-specific validation." },
        ]} />
        <h3 className="grid-title gap">Product performance advantages</h3>
        <NumGrid cols={3} items={[
          { title: "Tailored thermal performance", text: "Develop cured epoxy systems around the glass transition temperature and thermal requirements of your application." },
          { title: "Application-specific strength", text: "Match epoxy chemistry, reinforcement, and cure conditions to the strength, stiffness, and durability required in the finished part." },
          { title: "Versatile\nFormulations", text: "Select curing-agent formats and formulation ingredients for composite, adhesive, coating, and electrical application development." },
        ]} />
        <p className="grid-note">Processing benefits and final properties depend on the selected EsCure grade, complete formulation, and cure conditions.</p>
      </Section>
      <Section line>
        <Head wide={890} title="EsCure Performance and Processing Flexibility" sub="EsCure hardeners are available in low-viscosity liquid, viscous liquid, paste, and solid/powder formats. Select the grade and processing temperature to achieve the handling and flow needed for impregnation, coating, adhesive application, or molding." />
        <Table gold={2} cols="461px 461px 1fr" head={["Grade", "Format", "Representative hardener viscosity"]} rows={[
          ["ARO", "Low-viscosity liquid", "1,480 cP at 30°C; 155 cP at 50°C"], ["ARM", "Viscous liquid", "26,500 cP at 30°C; 96 cP at 80°C"],
          ["AR", "Paste", "126 cP at 170°C"], ["A-631", "Solid", "150 cP at 150°C"], ["A-1757", "Solid / powder", "4,850 cP at 180°C"],
        ]} />
      </Section>
      <Section tone="cream">
        <Head wide={690} title="When To Use EsCure" sub="ARCO is deployed when post-cure dimensional correction is required without part replacement, supporting applications that demand industrial corrosion protection." />
        <div className="when">
          <div className="when-img" data-m="img"><Image src="/img/escure-when.webp" alt="" fill sizes="(max-width:900px) 100vw, 448px" /></div>
          <ul data-m="group">{uses.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
        </div>
      </Section>
      <Section>
        <Head wide={790} title="Performance Highlights" sub="Highlights represent different grades and formulations. Gel time indicates gelation, rather than completion of cure" />
        <Table gold={2} cols="424px 424px 1fr" head={["Property", "Highlight", "Conditions"]} rows={[
          ["Pot life", "More than 1 year", "Mixed epoxy with uncatalyzed ATSP curing agent"], ["Rapid gelation", "Less than 26 seconds", "At 275°C; catalyzed ARM/BPA epoxy formulation"],
          ["Glass transition temperature", "224°C", "A-1757C; dry DMA tan δ peak"], ["Compressive strength", "155 MPa", "Cured A-1757C resin; ISO 604"],
        ]} />
      </Section>
      <FailureApps />
      <Section><Head title={"Frequently\nAsked"} sub="Addressing foundational curiosities regarding the ATSP ecosystem and dynamic covalent chemistries." /><Faq items={faq} chevron={<Svg name="chevron" />} /></Section>
      <Split tone="cream" flip img="/img/ripple.webp" alt="" overlay={<Svg name="pattern-partners-a" className="ov" motion="pattern" />}>
        <h2 data-m="lines">Ready to Apply EsCure to Your Components?</h2>
        <p className="sub" data-m="up">Submit a failure mode brief and receive a specific ARCO feasibility assessment within 48 hours.</p>
        <div className="btn-row" data-m="up"><Btn href="/contact">Start Validation Program</Btn><i /><Btn href="/contact">Download Technical Brief</Btn></div>
      </Split>
      <News tone="cream" line motor sub="Each engagement begins with the failure mode, informed by corrosion engineering insights, not the material." />
      <StartWith />
    </>
  );
}
