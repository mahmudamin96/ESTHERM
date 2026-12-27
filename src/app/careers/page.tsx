import type { Metadata } from "next";
import Link from "next/link";
import { Btn, DefList, Head, Hero, Section, StartWith } from "@/components/ui";
import { Svg } from "@/components/Svg";
import { jobs } from "@/lib/site";

export const metadata: Metadata = { title: "Career", description: "Join the scientists and engineers advancing engineered polymer systems." };

export default function Careers() {
  return (
    <>
      <Hero wide img="/img/hero-career.webp" title="CAREER" sub="We are a team of dedicated scientists and engineers, pioneering advancements in engineered polymer systems through dynamic covalent solutions." />
      <Section tone="cream">
        <div className="state">
          <h2 data-m="lines">A different<br />state of matter.</h2>
          <div>
            <p className="sub" data-m="up">At the core of the ATSP platform is a proprietary vitrimer chemistry. Unlike traditional thermosets that are permanently cross-linked, our networks utilize associative exchange reactions. This &quot;bond-shuffling&quot; mechanism allows the material to flow like a viscous liquid at elevated temperatures while maintaining full network integrity—enabling reshaping, recycling, and self-healing previously thought impossible in high-performance polymers.</p>
            <div className="state-cards" data-m="group">
              <article><h3>Intellectual Autonomy</h3><p>We provide the laboratory space and funding; you provide the direction of the inquiry.</p></article>
              <article><h3>Relational Growth</h3><p>Direct mentorship from the curators who established the original DCN platform v1.0.</p></article>
            </div>
          </div>
        </div>
      </Section>
      <Section>
        <Head title="Open Inquires" sub="Our platform seamlessly integrates into existing workflows, providing unparalleled opportunities for advanced polymer applications." />
        {jobs.length ? (
          <div className="g3 tight" data-m="group">
            {jobs.map((j) => (
              <Link href={`/careers/${j.slug}`} className="job" data-glow key={j.slug}>
                <div className="job-top"><span>{j.dept}</span><small>POSTED 3 DAYS AGO</small></div>
                <div><div className="chips"><span>FULL-TIME</span><span>HYBRID/SAN FRANCISCO</span></div>
                  <div className="job-foot"><h3>{j.title}</h3><span className="sq"><Svg name="arrow-diag" /></span></div></div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="nojobs"><Svg name="inbox" /><p>Check back soon - new roles are posted regularly.</p><h3>No open positions right now</h3></div>
        )}
        <div className="suit"><h3>Didn’t find the one that suits you?</h3><p className="sub">Send us your resume - maybe we’ll be looking for someone like you!</p><Btn href="/contact">Send Message</Btn></div>
      </Section>
      <Section tone="cream" className="pat-sec">
        <Svg name="pattern-career" className="pat pattern-career" motion="pattern" />
        <Head wide={740} title="Facilities" sub="Our state-of-the-art facility, known as 'Phoenix', utilizes advanced pyrolysis to break down complex polymers into simpler, reusable monomers. Unlike incineration, Phoenix boasts a 90-95% recovery rate, effectively diverting waste from landfills and transforming it into valuable resources for new polymer development. With Phoenix, we're committed to revolutionizing material lifecycles and minimizing environmental impact." />
        <div className="snug"><DefList rows={[
          { t: "R&D Lab", l: ["Polymer synthesis capabilities", "Formulation development", "Analytical characterization"] },
          { t: "Testing Facility", l: ["Mechanical testing", "Thermal analysis", "Environmental exposure"] },
          { t: "Pilot Manufacturing", l: ["Environmental exposure", "Process optimization", "Scale-up validation"] },
        ]} /></div>
      </Section>
      <StartWith />
    </>
  );
}
