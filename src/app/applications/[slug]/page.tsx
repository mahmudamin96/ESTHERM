import type { Metadata } from "next";
import Link from "next/link";
import { Btn, FailCard, Head, Hero, News, NumGrid, NumList, ProcessBand, Section, Split, StartWith, Table, Tiers } from "@/components/ui";
import { Tabs } from "@/components/interactive";
import { modes } from "@/lib/modes";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(modes).map((slug) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const m = modes[(await params).slug];
  return { title: `${m.name} Failure (${m.code})`, description: m.hero };
}

export default async function ModePage({ params }: P) {
  const { slug } = await params;
  const m = modes[slug];
  const none = (t: string) => <p className="nodata">{t} data for {m.code} is available on request. <Link href="/contact">Contact engineering</Link></p>;
  return (
    <>
      <Hero img={`/img/hero-${slug}.webp`} title={`${m.name.toUpperCase()}\nFAILURE`} eyebrow={`(Powered by ${m.code})`} sub={m.hero} cta={<Btn href="/contact">Start Validation Program</Btn>} />
      <Section><Head title={`${m.code}\nValidation`} sub={m.validation} /><NumGrid cols={2} items={m.cells} /></Section>
      <NumList title={"Real-\nWorld Use"} sub={m.world} pattern="pattern-corner" rows={m.uses.map((u) => (
        <ul key={u[0]} className="uses kv">{["Component", "Environment", "Benefit"].map((l, i) => <li key={l}><b>{l}</b>{u[i]}</li>)}</ul>
      ))} />
      <Section>
        <Tabs name="performance" labels={["Physical Properties", "Thermal Properties", "Mechanical Properties"]}
          head={<div><h2 data-m="lines">Performance Data</h2><p className="sub" data-m="up">Side-by-side reference for material application selection.</p></div>}
          panels={[
            <Table key="p" gold={1} cols="1fr 222px" head={["Physical Properties", <>{m.code} TM<sup>11</sup></>]} rows={m.table} />,
            none("Thermal property"), none("Mechanical property"),
          ]} />
      </Section>
      <Split tone="cream" img={`/img/service-${slug}.webp`} alt={`${m.name} performance in service`}>
        <h2 data-m="lines">Performance in Service</h2>
        <p className="sub" data-m="up">{m.service}</p>
        <Btn href="/contact">Start Validation Program</Btn>
      </Split>
      <Tiers />
      <Section tone="cream">
        <Head title="Others Failure Mode Applications" wide={700} sub={m.othersSub} />
        <div className="g2" data-m="group">{m.others.map((o) => <FailCard big slug={o} key={o} />)}</div>
      </Section>
      <ProcessBand />
      <News tone="cream" motor sub={m.news} />
      <StartWith />
    </>
  );
}
