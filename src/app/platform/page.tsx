import type { Metadata } from "next";
import { Btn, Capabilities, Head, Hero, Section, Split, StartWith, Table } from "@/components/ui";
import { Faq, ReadMore } from "@/components/interactive";
import { Svg } from "@/components/Svg";
import { faq } from "@/lib/faq";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Platform Technology", description: "Vitrimer-based polymer platform utilizing dynamic covalent chemistry." };

export default function Platform() {
  return (
    <>
      <Hero img="/img/hero-platform.webp" title={"PLATFORM\nTECHNOLOGY"} sub="Vitrimer-based polymer platform utilizing dynamic covalent chemistry. Capabilities others cannot offer. Performance others cannot match through advanced polymer materials and high performance polymers." />
      <Section tone="cream" id="technology">
        <div className="dcc">
          <div>
            <h2 data-m="lines">Dynamic Covalent Chemistry</h2>
            <div className="prose" data-m="up">
              <p>ATSP Innovations develops advanced polymer materials built on <b>Aromatic Thermosetting Copolyester (ATSP)</b> chemistry. Originating from pioneering research at the University of Illinois Urbana-Champaign, the platform combines the thermal and mechanical performance of an aromatic thermoset with the ability to exchange chemical bonds after curing. This combination enables durable materials for demanding environments while creating new possibilities for manufacturing, bonding, repair, and reuse.</p>
              <p>At the molecular level, ATSP begins with reactive aromatic oligomers—short polymer building blocks that form a three-dimensional, crosslinked network during curing.{" "}
                <ReadMore label="Read more">Unlike traditional thermosets that are permanently cross-linked, these networks utilize associative exchange reactions: the material can flow like a viscous liquid at elevated temperatures while maintaining full network integrity.</ReadMore></p>
            </div>
            <Btn href="/contact">Start Validation Program</Btn>
          </div>
          <div className="dcc-img" data-m="img"><Image src="/img/connector.webp" alt="Industrial connector" fill sizes="(max-width:900px) 100vw, 611px" /></div>
        </div>
      </Section>
      <Capabilities />
      <Section line id="comparison">
        <Head title={"Comparison to conventional\npolymers systems"} sub="Unlike standard epoxies or thermoplastics, vitrimers crosslink to create a strong network that can be reprocessed." />
        <Table gold={3} cols="346px 345px 346px 1fr" head={["Property", <>Conventional<br />Thermosets</>, "Thermoplastics", "Estherm"]} rows={[
          ["Processability", "Single cure only", "Fully reversible", "Controlled reshaping"],
          ["Chemical Resistance", "High", "Variable", "High + stability"],
          ["Mechanical Strength", "High (brittle)", "Lower (ductile)", "High + relaxation"],
          ["Repair / Recycle", "Not possible", "Melt reprocessing", "Thermally activated"],
          ["Repair / Recycle", "Excellent", "Poor to moderate", "Temperature dependent"],
        ]} />
      </Section>
      <Section tone="cream">
        <Head title={"Compatible Material\nApplication"} sub="ARCO works with all ATSP dynamic covalent polymer formulations." />
        <div className="compat" data-m="up">
          <h3>Failure Mode Applications</h3>
          <div className="compat-row"><Link href="/applications/thermal">FORG</Link><Link href="/applications/chemical">NOWE</Link><Link href="/applications/mechanical">REVN</Link></div>
          <Svg name="platform-diagram" motion="draw" />
          <h3>Arco Epoxy Curing Agent</h3>
          <Link className="arco" href="/applications/escure">ARCO</Link>
        </div>
      </Section>
      <Section><Head title={"Frequently\nAsked"} sub="Addressing foundational curiosities regarding the ATSP ecosystem and dynamic covalent chemistries." /><Faq items={faq} chevron={<Svg name="chevron" />} /></Section>
      <Split img="/img/jet.webp" alt="Fighter jet in a maintenance hangar" flip>
        <h2 data-m="lines">See platform in action</h2>
        <p className="sub" data-m="up">Each engagement begins with the failure mode, not the material.</p>
        <div className="btn-row" data-m="up"><Btn href="/applications" tone="gold">Failure Mode Application</Btn><i /><Btn href="/process">Process Application</Btn></div>
      </Split>
      <StartWith copy="mid" line />
    </>
  );
}
