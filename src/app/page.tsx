import { Btn, Capabilities, FailureApps, Hero, IndustryList, News, ProcessBand, StartWith } from "@/components/ui";

const ticker = ["Vitrimer-Based Chemistry", "Dynamic Bond Exchange", "Zero-Scrap Manufacturing", "End-of-Life Recovery", "Aerospace Validated", "Automotive Certified", "ASTM D638 Tested"];

export default function Home() {
  return (
    <>
      <Hero home img="/img/hero-home.webp" title={"WE ENGINEER\nAGAINST FAILURE"}
        sub="A material revolution that turns failure modes into competitive advantage — through ATSP technology engineered for system reliability testing and risk mitigation engineering in extreme environments."
        cta={<Btn href="/platform">Explore Platform</Btn>} />
      <Capabilities />
      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((k) => <ul key={k} aria-hidden={k === 1 || undefined}>{ticker.map((t) => <li key={t}>{t}</li>)}</ul>)}
        </div>
      </div>
      <FailureApps />
      <ProcessBand />
      <IndustryList cta="Start Validation" more />
      <News />
      <StartWith copy="long" />
    </>
  );
}
