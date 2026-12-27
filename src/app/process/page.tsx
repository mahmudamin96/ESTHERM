import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Btn, Head, Hero, News, Section, Split, StartWith } from "@/components/ui";
import { Svg } from "@/components/Svg";

export const metadata: Metadata = { title: "Application Process", description: "Composite manufacturing, molding and coating routes for Estherm and EsCure materials." };

type Step = { t: string; k?: string; p: [string, string]; c: string; id?: string };
const composite: Step[] = [
  { t: "Vacuum Bagging", k: "Estherm / EsCure", c: "Flexible-bag consolidation of a composite laminate", p: ["Vacuum bagging uses a sealed flexible bag and vacuum to consolidate composite laminates during processing. ATSP’s Estherm and EsCure technologies offer material options for development panels, shaped components, and reinforced structures.", "Estherm provides an aromatic copolyester matrix for demanding thermal applications, while EsCure-based epoxy formulations can be tailored around layup time and heated cure. We work with manufacturers to match resin behavior, reinforcement, and processing conditions to their equipment and performance requirements."] },
  { t: "Prepreg Fabrication", k: "Estherm / EsCure", c: "Resin and reinforcement combined before layup", p: ["Prepreg fabrication combines resin and reinforcement before component layup, providing control over resin content and material distribution. ATSP works with manufacturers to evaluate Estherm and EsCure-based systems for reinforced fabrics and tapes. Development focuses on impregnation quality, handling, storage stability, and final cure.", "Estherm offers a route to aromatic copolyester composites, while EsCure supports epoxy formulation development where working time and heat-activated cure are priorities. Together, we can develop a material approach suited to your reinforcement, manufacturing process, and finished-part requirements."] },
  { t: "Vacuum Assisted Resin Transfer Molding — VARTM", k: "EsCure / Dedicated Estherm assessment", c: "Vacuum-assisted resin flow through dry reinforcement", p: ["VARTM draws liquid resin through dry reinforcement under vacuum to produce composite panels, shells, and larger structures. EsCure-based epoxy formulations offer a starting point for balancing fiber wetting, infusion time, and cure response. ATSP works with manufacturers to evaluate resin flow against part geometry, reinforcement architecture, and available temperature control.", "For applications requiring an Estherm matrix, a dedicated processing assessment addresses material delivery and condensation-cure requirements. Our approach connects formulation development with reliable filling and finished-part quality."] },
  { t: "Pultrusion", k: "EsCure / Estherm development", c: "Continuous manufacture of a constant-section profile", p: ["Pultrusion continuously combines reinforcement and resin to manufacture rods, tubes, channels, and other profiles with a consistent cross section. ATSP works with pultruders to evaluate EsCure-based epoxy formulations that balance processing stability before the die with cure under heated conditions.", "Development considers fiber wetting, pulling force, surface quality, and finished-profile performance. Estherm-based profiles can also be explored through tailored material and process development. We help manufacturers connect resin selection with their profile design, production equipment, and application requirements."] },
];
const molding: Step[] = [
  { t: "Reaction Injection Molding — RIM", c: "Reactive material delivery, mixing, and mold filling", p: ["Reaction injection molding forms components by introducing reactive liquid materials into a mold, where they cure into a solid polymer. ATSP is exploring EsCure-based epoxy formulations for reactive liquid-molding applications, including housings, covers, and selected filled components.", "Development focuses on material delivery, mixing, mold filling, and controlled cure. Compatibility with conventional RIM equipment must be established for the selected formulation. We work with manufacturers to assess feasibility and identify the processing route best suited to their component and production requirements."] },
  { t: "Compression Molding", c: "Heat and pressure applied to polymer and composite materials", p: ["Compression molding uses heat and pressure to form polymer and composite materials into components, including rings, brackets, pump parts, and bulk shapes for machining. ATSP’s Estherm molding materials provide options for reinforced parts intended for demanding applications, including cured vitrimer compounds that consolidate through heat-activated bond exchange.", "EsCure-based epoxy formulations offer a separate route for reactive compression-molding development. We work with manufacturers to select the material form, reinforcement, and processing conditions that support consistent mold filling, dimensional quality, and finished-part performance."] },
];
const coating: Step[] = [
  { id: "powder", t: "Electrostatic Powder Coating", c: "Charged powder deposited onto a grounded component", p: ["ATSP’s solid oligomers can be processed into fine powders for electrostatic application. Charged powder particles are deposited onto a prepared, grounded component, then heated to flow and cure into a continuous coating. This method applies the coating without a liquid solvent carrier and is well suited to compatible metal components.", "Estherm-based formulations and tribological coatings provide options for applications requiring thermal stability, low friction, wear resistance, or corrosion protection. We tailor material selection, surface preparation, and curing conditions to the component geometry and service requirements."] },
  { id: "spray", t: "Solvent-Borne Spray Coating", c: "Spray application followed by solvent removal and thermal cure", p: ["ATSP oligomers dissolve in suitable polar aprotic solvents, allowing them to be formulated for spray application. The liquid coating is applied to a prepared surface, followed by controlled solvent removal and thermal curing to form a continuous polymer film. This approach offers flexibility in coating thickness and coverage, including selected areas and geometries accessible to the spray.", "Estherm and EsCure-based formulations can incorporate additives for specific surface functions, including friction reduction and wear resistance. We match the formulation, surface preparation, and cure schedule to the substrate and application, including compatible metals, ceramics, and composites."] },
];

function Steps({ title, sub, items, from, cream, id }: { title: string; sub: string; items: Step[]; from: number; cream?: boolean; id?: string }) {
  return (
    <Section tone={cream ? "cream" : "dark"} id={id} className="steps-sec">
      <h2 data-m="lines">{title}</h2>
      <p className="sub steps-sub" data-m="up">{sub}</p>
      <ol className="steps">
        {items.map((s, i) => (
          <li key={s.t} id={s.id}>
            <span className="num" data-m="up">0{i + 1}/</span>
            <div data-m="up"><h3>{s.t}</h3>{s.k && <small>{s.k}</small>}<p>{s.p[0]}</p><p>{s.p[1]}</p></div>
            <figure><div data-m="img"><Image src={`/img/proc-${from + i}.webp`} alt={s.c} fill sizes="(max-width:900px) 100vw, 514px" /></div><figcaption>{s.c}</figcaption></figure>
          </li>
        ))}
      </ol>
    </Section>
  );
}

const why = [
  ["Reliability", "Manufacturing defects and inconsistencies lead to field failures. Process control reduces variability and improves part-to-part consistency through quality control."],
  ["Cost", "Scrap and rework drive manufacturing costs. Ability to correct defects post-cure eliminates waste and reduces production cycle time through process optimization."],
  ["Sustainability", "Traditional thermosets cannot be recycled. End-of-life disposal creates environmental burden and limits circular economy implementation and sustainable manufacturing practices."],
];

export default function Process() {
  return (
    <>
      <Hero img="/img/hero-process.webp" title={"PERFORMANCE\nTHROUGH\nTHE LIFECYCLE"} sub="Applications Process enhance manufacturing consistency, enable repair and reprocessing, and extend lifecycle performance across all material systems through process optimization." cta={<Btn href="#composite">Explore Application</Btn>} />
      <Section tone="cream" className="why-sec">
        <div className="why-top"><h2 data-m="lines">Why Process Matters</h2><p className="sub" data-m="up">Post cure correction of manufacturing defects through dynamic reshaping of the polymer network. Returning material to its intended, accurate geometry or adapted to correct tolerances without scrapping, improving manufacturing efficiency.</p></div>
        <div className="why" data-m="group">{why.map(([t, d], i) => <article key={t}><span className="num">0{i + 1}//</span><h3>{t}</h3><p>{d}</p></article>)}</div>
      </Section>
      <Steps id="composite" from={1} items={composite} title="Composite Manufacturing" sub="Match resin behavior, reinforcement, and processing conditions — from laminate layup to continuous profiles." />
      <Steps cream id="molding" from={5} items={molding} title="Molding Methods" sub="Evaluate reactive liquid routes and heat-and-pressure processing against component and production requirements." />
      <Steps id="coating" from={7} items={coating} title="Coating Technologies" sub="Connect formulation, surface preparation, and thermal cure with the component geometry and service environment." />
      <Section tone="cream">
        <Head wide={690} title="Process Applications" sub="Manufacturing and lifecycle solutions that work alongside material applications." />
        <div data-m="up">
          <Link href="/applications/escure" className="fcard wide">
            <Image src="/img/proc-img.webp" alt="" fill sizes="(max-width:900px) 100vw, 1268px" />
            <div className="fcard-text"><div><h3>EsCure - MANUFACTURING</h3><p>Post-cure correction of dimensional defects. Zero-scrap manufacturing through thermally-activated reshaping.</p></div><span className="sq"><Svg name="arrow-diag" /></span></div>
          </Link>
        </div>
      </Section>
      <Split gray img="/img/connector.webp" alt="Industrial connector" overlay={<Svg name="pattern-partners-a" className="ov" motion="pattern" />}>
        <h2 data-m="lines">Failure Mode + EsCure</h2>
        <p className="sub" data-m="up">Combine any material application with EsCure to enable manufacturing flexibility:</p>
        <ul className="dots" data-m="group"><li>Correct dimensional errors post-cure</li><li>Repair surface defects without scrapping part</li><li>Adjust dimensions post-cure through controlled reshaping</li></ul>
        <Btn href="/applications/escure">View Details</Btn>
      </Split>
      <News line motor />
      <StartWith copy="mid" line />
    </>
  );
}
