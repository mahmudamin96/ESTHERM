import type { Metadata } from "next";
import Image from "next/image";
import { DefList, Head, Hero, NumGrid, NumList, Section, StartWith, Table } from "@/components/ui";
import { Milestones, ReadMore, type Stone } from "@/components/interactive";
import { Svg } from "@/components/Svg";

export const metadata: Metadata = { title: "About Estherm", description: "Decades of high-performance polymer research, from the University of Illinois to aerospace, defense and industry." };

/* Only 2017 is written in the design. Other entries reuse the "Engineering Expansion" table; 2018–2020 has no source copy yet. */
const stones: Stone[] = [
  { y: "1989", big: "1989", t: "Research Begins", l: ["Advanced polymer research begins at UIUC."] },
  { y: "2000", big: "2000", t: "Solid-State Bonding", l: ["First vitrimer solid-state adhesive demonstration."] },
  { y: "2015", big: "2015", t: "Company Established", l: ["Delaware C-Corporation established."] },
  { y: "2017", big: "2017", t: "Strategic Expansion", l: ["Company strategy expands from protective coatings into high-strength, reversible structural adhesives.", "NASA awards ATSP a landmark Phase I contract to develop reversible adhesives for In-Space Assembly (ISA). Testing demonstrates the material can repeatedly bond and debond while maintaining structural integrity through more than 50 bonding cycles."] },
  { y: "2018–2020", big: "2018–20", t: "Program Development", l: ["Details to be confirmed."] },
  { y: "2020", big: "2020", t: "Move to Houston", l: ["EnterpriseWorks graduation and Houston relocation."] },
  { y: "2022-2025", big: "2022–25", t: "Commercialization", l: ["Estherm™, AV-Foam™ and VC201 commercialization in 2023."] },
  { y: "2025", big: "2025", t: "New Facility", l: ["Waller Manufacturing Facility acquired."] },
  { y: "2026", big: "2026", t: "One Headquarters", l: ["Headquarters and manufacturing fully relocated."] },
];
const team = [["Andreas Polycarpou", "Chairman & Co-founder"], ["Gaëtan Bonhomme", "Co-founder"], ["Md Saifur Rahman", "Chief Operating Officer"], ["Jacob Meyer", "VP of Technology"], ["Shahariar Choudhury", "Advisor - Growth & Commercial Strategy"]];
const evo: { t: string; l: string[]; sub?: string[]; end?: string }[] = [
  { t: "Estherm™ Flagship Resins", l: ["To establish a unified commercial identity, ATSP consolidated its portfolio of aromatic copolyester resins, vitrimer-based compression molding compounds, tribological composites, and solid-state adhesive technologies under the flagship Estherm™ brand.", "These materials serve demanding aerospace, industrial, and high-temperature engineering applications where conventional polymers cannot meet performance requirements."] },
  { t: "AV-Foam™", l: ["Introduced in 2023, AV-Foam™ represents ATSP's expansion into syndiotactic high-temperature structural foams.", "Designed for demanding structural and safety-critical applications, the material has already been deployed in programs supported by the U.S. Department of Homeland Security (DHS)."] },
  { t: "Estherm™ VC201", l: ["ATSP successfully commercialized Estherm™ VC201, a specialized thermoplastic additive engineered to improve wear resistance and significantly extend the operational life of PTFE and other engineering thermoplastics.", "The product continues to support industrial manufacturers requiring enhanced durability under demanding operating conditions."] },
  { t: "Aerospace & Defense Programs", l: ["ATSP's technologies have become integral to multiple national security initiatives.", "The company secured U.S. Space Force (USSF) Phase I and Phase II contracts supporting next-generation in-space assembly technologies, deployable space structures, and advanced satellite infrastructure."] },
  { t: "EsCure™", l: ["Building upon decades of expertise in ester exchange chemistry, ATSP expanded beyond advanced resins into epoxy curing technologies.", "The result was EsCure™, an innovative family of aromatic copolyester epoxy curing agents that react efficiently with epoxy systems without generating volatile side products."], sub: ["Shelf life exceeding one year at room temperature", "Outstanding thermal stability", "Safer handling characteristics", "Improved composite manufacturing performance", "Enhanced processing reliability"], end: "EsCure™ represents the latest evolution of ATSP's proprietary chemistry platform." },
];

export default function About() {
  return (
    <>
      <Hero wide img="/img/hero-about.webp" title={"ENGINEERING\nFOUNDATIONS"} sub="From pioneering vitrimer chemistry at the University of Illinois to advancing aerospace, defense, and industrial materials, ATSP Innovations has spent decades redefining what high-performance polymers can achieve." />
      <Section>
        <Head wide={690} title="Mission & Story" sub="The foundation of ATSP Innovations began with a bold scientific ambition to redefine the limits of high-temperature polymer materials." />
        <div className="story">
          <div className="story-img" data-m="img"><Image src="/img/jet.webp" alt="Fighter jet in a maintenance hangar" fill sizes="(max-width:900px) 100vw, 598px" /></div>
          <div>
            <p data-m="up">In the late twentieth century, pioneering polymer chemist <b>Dr. James Economy</b>, inventor of the industry-standard liquid crystalline polymers <b>Ekonol®</b> and <b>Xydar®</b>, challenged his research team at the <b>University of Illinois Urbana-Champaign (UIUC)</b> to accomplish what many considered impractical—a high-performance thermosetting aromatic polyester capable of operating under extreme conditions while maintaining exceptional mechanical performance.</p>
            <p data-m="up">This research would become one of the earliest practical demonstrations of what the materials industry now recognizes as <b>Covalently Adaptive Networks (CANs)</b>, commonly known as <b>vitrimers</b>. By 2000, the team successfully demonstrated <b>solid-state adhesive bonding</b>, proving that dynamic polymer networks could deliver exceptional structural performance while remaining chemically adaptive.</p>
            <ReadMore label="See More"><p>From those foundations, ATSP moved from protective coatings into reversible structural adhesives, high-temperature foams, wear-resistant additives and next-generation epoxy curing technologies.</p></ReadMore>
          </div>
        </div>
      </Section>
      <Section className="pat-sec stone-sec">
        <Svg name="pattern-about" className="pat pattern-about" motion="pattern" />
        <Head wide={740} title="Company Milestones" sub="Our state-of-the-art facility, known as 'Phoenix', utilizes advanced pyrolysis to break down complex polymers into simpler, reusable monomers. Unlike incineration, Phoenix boasts a 90-95% recovery rate, effectively diverting waste from landfills and transforming it into valuable resources for new polymer development. With Phoenix, we're committed to revolutionizing material lifecycles and minimizing environmental impact." />
        <Milestones items={stones} start={3} />
      </Section>
      <Section className="team-sec">
        <div className="team">
          <div><h2 data-m="lines">Executive Team</h2><p className="sub" data-m="up">Meet the professionals leading day-to-day operations and delivering organizational excellence.</p></div>
          {team.map(([n, r], i) => (
            <figure key={n} data-m="up" tabIndex={0}><Image src={`/img/team-${i + 1}.webp`} alt={`Portrait of ${n}`} fill sizes="(max-width:760px) 100vw, 416px" /><figcaption><b>{n}</b>{r}</figcaption></figure>
          ))}
        </div>
      </Section>
      <Section>
        <Head wide={890} title="Engineering Approach" sub="ATSP's advanced recycling technology — a precise thermal process that transforms end-of-life ATSP components into high-value oligomeric feedstocks, achieving 85-92% material recovery and generating reusable precursor streams for advanced polymer synthesis." />
        <NumGrid cols={2} items={[
          { title: "Start with failure mode", text: "We don't lead with material properties. We start with what is failing and why." },
          { title: "Tune the platform", text: "Capabilities are combined to address the specific failure mechanism, not applied generically." },
          { title: "Validate under real conditions", text: "Testing against actual duty cycles, not idealised lab conditions." },
          { title: "Support through production", text: "Engagement continues from sample to low-volume production." },
        ]} />
      </Section>
      <NumList bold title={"Production\nEvolution"} sub="Our platform is built to effortlessly slot into current engineering processes, unlocking unprecedented capabilities for thermoset applications."
        rows={evo.map((e) => (
          <div key={e.t} className="evo"><b>{e.t}</b><ul>{e.l.map((x) => <li key={x}>{x}</li>)}{e.sub && <li>Key benefits include:<ul>{e.sub.map((x) => <li key={x}>{x}</li>)}</ul></li>}{e.end && <li>{e.end}</li>}</ul></div>
        ))} />
      <Section>
        <Head wide={790} title="Engineering Expansion" sub="Side-by-side reference for material application selection. Retention of original mechanical properties after ARCO correction protocol. Post-ARCO mechanical property retention vs baseline (ASTM D638)" />
        <Table end gold={1} cols="1fr 2fr" head={["Year", "Milestone"]} rows={[
          ["1989", "Advanced polymer research begins at UIUC"], ["2000", "First vitrimer solid-state adhesive demonstration"], ["NSF", "Phase I & II commercialization awards"], ["2015", "Delaware C-Corporation established"], ["2017", "NASA reversible adhesive program begins"], ["2020", "EnterpriseWorks graduation and Houston relocation"], ["2023", "Estherm™, AV-Foam™ and VC201 commercialization"], ["2025", "Waller Manufacturing Facility acquired"], ["2026", "Headquarters and manufacturing fully relocated"],
        ]} />
      </Section>
      <Section tone="cream" className="programs">
        <div className="numlist">
          <div className="numlist-head"><h2 data-m="lines">Validation Programs</h2><p className="sub" data-m="up">All engineering data is derived from certified third-party laboratory validations across standard environmental constraints.</p></div>
          <DefList rows={[
            { t: "National Science Foundation", l: ["Phase I SBIR commercialization"] }, { t: "National Science Foundation", l: ["Phase II manufacturing development"] },
            { t: "NASA", l: ["Phase I In-Space Assembly reversible adhesive program"] }, { t: "U.S. Space Force", l: ["Phase I deployable spacecraft technologies"] },
            { t: "U.S. Space Force", l: ["Phase II advanced space infrastructure"] }, { t: "Department of Homeland Security", l: ["AV-Foam™ deployment for demanding structural applications"] },
          ]} />
        </div>
      </Section>
      <Section tone="cream" line>
        <div className="future">
          <div>
            <h2 data-m="lines">Building the Future of<br />Advanced Materials</h2>
            <div className="prose" data-m="up">
              <p>Today, ATSP Innovations continues to expand the possibilities of high-performance polymers through continuous research, advanced manufacturing, and proprietary material science.</p>
              <p>From pioneering one of the earliest practical vitrimer systems to developing industry-leading aromatic copolyester resins, reversible structural adhesives, high-temperature foams, wear-resistant additives, and next-generation epoxy curing technologies, every innovation reflects decades of scientific expertise and engineering excellence.</p>
              <p>Operating from its headquarters and manufacturing facility in <b>Waller, Texas,</b> ATSP continues to support aerospace, defense, industrial manufacturing, and emerging technologies with advanced material solutions engineered for the world&apos;s most demanding environments.</p>
            </div>
          </div>
          <div className="future-img" data-m="img"><Image src="/img/about-main.webp" alt="Industrial shaft and bearing" fill sizes="(max-width:900px) 100vw, 584px" /></div>
        </div>
      </Section>
      <StartWith />
    </>
  );
}
