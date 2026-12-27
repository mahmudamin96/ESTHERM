import type { Metadata } from "next";
import { Btn, Head, Hero, IndustryList, News, NumGrid, Section, StartWith, Table } from "@/components/ui";

export const metadata: Metadata = { title: "Industries", description: "Aerospace, automotive, energy, industrial, medical and defense applications for ATSP materials." };

const matrix: [string, number[]][] = [["Aerospace", [1, 1, 1, 1]], ["Automotive", [1, 0, 0, 0]], ["Energy", [1, 1, 0, 1]], ["Industrial", [1, 1, 0, 0]], ["Medical", [1, 1, 1, 1]], ["Defense", [1, 0, 1, 1]]];

export default function Industries() {
  return (
    <>
      <Hero img="/img/hero-industries.webp" title="INDUSTRIES" sub="ATSP bridges the gap between molecular innovation and industrial performance, serving industries where materials face demanding operational environments and require proven material performance." />
      <Section>
        <Head title="Engagement Model" sub="Seven steps from industry to production support through materials engineering." wide={690} />
        <NumGrid cols={2} extra={<Btn href="/applications" tone="red">Explore Application</Btn>} items={[
          { title: "Initial Inquiry", text: "Reach out to us to explore how our advanced polymer systems can meet your specific engineering challenges and application needs through material selection." },
          { title: "Technical Assessment", text: "Our team conducts thorough analyses, employing advanced techniques to evaluate material properties and performance metrics through material testing." },
          { title: "Application Selection", text: "Choose the optimal ATSP polymer for your project, enhancing both effectiveness and lifespan through performance optimization." },
          { title: "Sample Development", text: "We produce small batches of ATSP polymers tailored to your application for hands-on testing and product validation." },
          { title: "Testing & Validation", text: "Rigorous testing protocols ensure each batch meets stringent quality and performance benchmarks for reliability testing." },
          { title: "Scale-up Planning", text: "Adhering to EU guidelines, XONE facilitates efficient scaling for aerospace, ensuring seamless integration, regulatory compliance, and production readiness." },
          { title: "Production Support", text: "Streamlined support ensures swift transitions from validation to full-scale production and manufacturing efficiency." },
        ]} />
      </Section>
      <IndustryList cta="Start Validation Program" />
      <Section>
        <Head title="Quick Reference Matrix" sub="Application relevance across all industries at a glance." />
        <Table gold={-1} cols="301px 283px 284px 283px 1fr" head={["Industry", "FORG", "NOWE", "REVN", "ARCO"]}
          rows={matrix.map(([n, v]) => [n, ...v.map((x, i) => x ? <span key={i} className="gdot" role="img" aria-label="Relevant" /> : <span key={i} className="sr">Not listed</span>)])} />
      </Section>
      <Section line className="discuss-sec">
        <div className="discuss">
          <h2 data-m="lines">Discuss Your Failure Mode</h2>
          <p data-m="up">Start with what is failing. Our engineering team will identify which<br />applications apply and define a validation pathway.</p>
          <Btn href="/contact">Start Validation</Btn>
        </div>
      </Section>
      <News tone="cream" motor />
      <StartWith copy="mid" />
    </>
  );
}
