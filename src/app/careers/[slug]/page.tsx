import type { Metadata } from "next";
import { Btn, Hero, Section, StartWith } from "@/components/ui";
import { ApplyModal } from "@/components/forms";
import { Svg } from "@/components/Svg";
import { jobs } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => jobs.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  return { title: jobs.find((j) => j.slug === slug)!.title };
}

export default async function Job({ params }: P) {
  const { slug } = await params;
  const j = jobs.find((x) => x.slug === slug)!;
  return (
    <>
      <Hero img="/img/hero-career-detail.webp" title={j.title.toUpperCase().replace(/ (?=\S+$)/, "\n")} sub="We are a team of dedicated scientists and engineers, pioneering advancements in engineered polymer systems through dynamic covalent solutions." />
      <Section tone="cream" className="jobd">
        <h2 data-m="lines">What we looking for</h2>
        <p className="sub" data-m="up">As a {j.title} at ATSP, you&apos;ll spearhead the development of cutting-edge polymer solutions, translating research into tangible product advancements. Collaborate with industry leaders, tackle complex material challenges, and drive innovation through real-world applications.</p>
        <dl data-m="group">{[["Department", "Operations"], ["Team size", "9"], ["Working hours", "Flexible"], ["Collaboration with", "Operations & Product Team"]].map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        <h2 data-m="lines">Responsibilities</h2>
        <ul data-m="group"><li>Lead discovery audits to identify data bottlenecks and risks.</li><li>Develop predictive insight models for client decision-making.</li><li>Translate complex data into clear, executive-ready strategies.</li><li>Collaborate with Operations on risk mapping and KPI frameworks.</li><li>Present findings and recommendations directly to client leadership.</li></ul>
        <h2 data-m="lines">Requirements</h2>
        <ul data-m="group"><li>5+ years in data strategy, analytics, or consulting.</li><li>Strong background in risk modeling, forecasting, or BI tools.</li><li>Ability to communicate complex insights in simple terms.</li><li>Consulting experience (preferred, not mandatory).</li><li>Fluent English</li></ul>
        <div className="btn-row"><ApplyModal job={j.title} arrow={<Svg name="arrow-cream" />} upload={<Svg name="upload" />} success={<Svg name="success" />} /><i /><Btn href="/careers">Back to Career</Btn></div>
      </Section>
      <StartWith />
    </>
  );
}
