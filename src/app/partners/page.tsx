import type { Metadata } from "next";
import Link from "next/link";
import { Btn, DefList, Head, Hero, NumGrid, NumList, Section, Split, StartWith } from "@/components/ui";
import { Svg } from "@/components/Svg";

export const metadata: Metadata = { title: "Partners & Investors", description: "Structured partnerships for development, manufacturing, distribution and research, and information for investors." };

const phoenix = "Our state-of-the-art facility, known as 'Phoenix', utilizes advanced pyrolysis to break down complex polymers into simpler, reusable monomers. Unlike incineration, Phoenix boasts a 90-95% recovery rate, effectively diverting waste from landfills and transforming it into valuable resources for new polymer development. With Phoenix, we're committed to revolutionizing material lifecycles and minimizing environmental impact.";
const opp: [string, string][] = [
  ["Development Partner", "The Development Partner track involves joint development programs focused on specific applications, targeting OEMs that bring clearly defined failure modes and validation requirements. These collaborations operate under co-development agreements with shared IP rights and typically span a timeline of 12 to 24 months."],
  ["Manufacturing Partner", "The Manufacturing Partner track focuses on scale-up and production integration, seeking contract manufacturers with specialized composite or thermoset capabilities. These engagements center on technology transfer and process qualification, typically carrying an estimated timeline of 6 to 12 months."],
  ["Distribution Partner", "The Distribution Partner track focuses on regional or industry-specific distribution, targeting materials distributors equipped with technical sales capabilities. These partnerships are structured through distribution agreements paired with technical support, moving on an estimated timeline of 3 to 6 months."],
  ["Research Partner", "The Research Partner track centers on academic or institutional research collaborations, targeting universities and national laboratories with deep polymer expertise. These initiatives take the form of sponsored research or collaborative programs, with a flexible timeline that varies depending on project scope."],
];
const focus = [
  ["Renewable Energy", "Advanced wind turbine blade materials", "Material scientists specializing in lightweight composites"],
  ["Automotive", "Electric vehicle battery thermal management systems", "Battery manufacturers and heat exchanger developers"],
  ["Biomedical Devices", "Implantable sensors with biocompatible coatings", "Medical device firms and polymer chemists"],
  ["Consumer Electronics", "Flexible displays with improved durability", "Screen manufacturers and flexible substrate suppliers"],
];
const years = [["2010", "Company Founded", "Platform technology development initiated"], ["2021", "Seed Round", "$3M raised from strategic materials investors"], ["2022", "First Commercial Pilot", "Aerospace partner validation program launched"], ["2023", "Scale-up Initiated", "$12M raised, production scale-up initiated"], ["2024", "Manufacturing Expansion", "Pilot production facility operational"], ["2026", "Revenue Scale", "Multiple production programs, target $20M+ ARR"]];
const funds: [string, number, string][] = [["Manufacturing Scale-up", 40, "Production capacity expansion and equipment"], ["R&D & Product Development", 30, "New application development and formulation optimization"], ["Commercial Team", 20, "Sales, technical support, and business development"], ["Operations & G&A", 10, "Facilities, administration, and working capital"]];

export default function Partners() {
  return (
    <>
      <Hero wide img="/img/hero-partners.webp" title={"PARTNERS &\nINVESTORS"} sub="ATSP collaborates with strategic partners and investors through technology partnerships to commercialize advanced polymer solutions. We engage through structured partnerships for development, manufacturing, and distribution — while building a materials company with sustainable competitive advantages through IP, customer validation, and application expertise." />
      <NumList title={"Partnership\nOpportunities"} pattern="pattern-partners-a" sub="We work with industry partners to bring vitrimer technology to market through strategic partnership opportunities in co-development, manufacturing, distribution, and research collaborations."
        rows={opp.map(([t, d]) => <ul key={t} className="uses"><li><b>{t}</b>{d}</li></ul>)} />
      <Section>
        <Head wide={890} title="Partnership Benefits" sub="ATSP is a revolutionary process that transforms end-of-life components into valuable resources. Our innovative approach enables up to 92% material recovery, turning waste into reusable materials for new polymer creation. By closing the loop on polymer manufacturing, XONE offers a sustainable and economically viable solution for our partners and research partnerships." />
        <NumGrid cols={2} items={[
          { title: "Priority access to new tech and applications", text: "Maintained thermal stability between 87–94% for structural integrity." },
          { title: "Joint marketing campaigns for key applications", text: "Controlled thermolysis ensures quality and consistency. Technical support and validation assistance" },
          { title: "Shared publications and patent rights for research partners", text: "Achieve a full cycle in under 6 hours, accelerating design iteration." },
          { title: "Discounted rates on\njoint projects", text: "Meets FAA safety standards; on-site NOVOS repairs reduce downtime for aviation partners." },
        ]} />
      </Section>
      <Section tone="cream">
        <Head title="Current Partner Focus Areas" sub="Each engagement begins with the failure mode, not the material." right={<Btn href="/contact">Start Validation</Btn>} />
        <div className="focus" data-m="group">{focus.map((r) => <dl key={r[0]}>{["Industry", "Current Focus", "Seeking Partners"].map((l, i) => <div key={l}><dt>{l}</dt><dd>{r[i]}</dd></div>)}</dl>)}</div>
      </Section>
      <Section>
        <Head title="What We Look For in Partners" sub="Four primary failure mechanisms addressed by material applications" />
        <NumGrid cols={2} items={[
          { icon: "look-1", title: "Clear Problem Definition", text: "Permanent shape change under sustained load. Stress concentration leads to dimensional instability and loss of fit tolerance." },
          { icon: "look-2", title: "Technical Engagement", text: "Chemical or thermal breakdown of material properties. Environmental exposure causes loss of mechanical strength and structural integrity." },
          { icon: "look-3", title: "Validation Commitment", text: "Irreversible cracking or fracture from impact or overload. Stress-induced defects propagate and lead to catastrophic failure." },
          { icon: "look-4", title: "Partner Ecosystem", text: "ATSP works with leading organizations across the value chain — from raw material suppliers to end-use OEMs. Our partner network enables rapid development and commercialization." },
        ]} />
      </Section>
      <Section tone="cream" className="pat-sec">
        <Svg name="pattern-partners-b" className="pat pattern-partners-b" motion="pattern" />
        <Head wide={740} title="Investment Highlights" sub="Our state-of-the-art facility, known as 'Phoenix', utilizes advanced pyrolysis to break down complex polymers into simpler, reusable monomers. Unlike incineration, Phoenix boasts a 90-95% recovery rate, effectively diverting waste from landfills and transforming it into valuable resources for new polymer development, creating compelling investment opportunities. With Phoenix, we're committed to revolutionizing material lifecycles and minimizing environmental impact." />
        <DefList rows={[
          { t: "Market Opportunity", l: ["Addressing $15B+ thermoset market with recyclable, reprocessable alternatives.", "Multiple high-growth verticals: EV batteries, aerospace composites, renewable energy."] },
          { t: <>IP &amp; Technology<br />Position</>, l: ["Proprietary vitrimer formulations and application-specific implementations.", "8 issued patents, 12 pending applications across platform and applications."] },
          { t: "Customer Validation", l: ["Addressing $15B+ thermoset market with recyclable, reprocessable alternatives.", "Tier 1 aerospace, automotive, and energy partners under NDA."] },
          { t: "Customer Validation", l: ["Deep polymer chemistry and manufacturing expertise.", "23 team members, 150+ years combined industry experience."] },
        ]} />
      </Section>
      <Section className="years">
        <Head wide={740} title="Company Milestones" sub={phoenix} />
        <DefList rows={years.map(([y, t, d]) => ({ t: <><span>{y}</span><em>{t}</em></>, l: [d] }))} />
      </Section>
      <Section>
        <Head wide={760} title="Company Milestones" sub={phoenix} />
        <div className="funds">
          {funds.map(([t, n, d]) => (
            <div key={t}>
              <div className="funds-top"><h3>{t}</h3><p aria-label={`${n}%`}><span aria-hidden data-m="count" data-to={n}>{n}</span><small aria-hidden>%</small></p></div>
              <div className="bar"><i data-m="bar" style={{ width: `${n + 2}%` }} /></div>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </Section>
      <Split tone="cream" img="/img/ripple.webp" alt="" overlay={<Svg name="partners-group" className="ov grp" />}>
        <h2 data-m="lines">Investor &amp; Partnership Inquiries</h2>
        <p className="sub" data-m="up">For detailed financial information, pitch decks, and investor discussions with strategic investors — or to explore how ATSP can support your development, manufacturing, or commercialization objectives.</p>
        <Link href="/contact" className="solid inv">Contact Us</Link>
      </Split>
      <StartWith solid />
    </>
  );
}
