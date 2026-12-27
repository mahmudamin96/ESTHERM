import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hero, NewsCard, Section, StartWith } from "@/components/ui";
import { NewsList } from "@/components/interactive";
import { Svg } from "@/components/Svg";
import { articles, featured } from "@/lib/site";

export const metadata: Metadata = { title: "News & Insights", description: "Articles, case studies, and news from Estherm." };

export default function NewsPage() {
  return (
    <>
      <Hero wide img="/img/hero-news.webp" title={"NEWS &\nINSIGHT"} sub="Discover articles, case studies, and news on the latest trends and insights. These resources highlight real-world applications and success stories, keeping you informed and inspired by diverse perspectives." />
      <Section>
        <h2 data-m="lines">Featured Insights</h2>
        <Link href={`/news/${featured.slug}`} className="feat" data-m="up">
          <div className="feat-img"><Image src={featured.img} alt="" fill sizes="(max-width:900px) 100vw, 503px" /></div>
          <div className="feat-text">
            <p className="kick"><b>CASE STUDY</b><small>SEPTEMBER 16, 2025</small></p>
            <h3>{featured.title}</h3>
            <p>Deadlines were missed due to poor coordination and unclear accountability. This led to financial risks and declining client trust.</p>
            <div className="author"><Image src="/img/author.webp" alt="" width={75} height={75} /><p><b>John Kowalski</b>— CEO &amp; Co-Founder</p></div>
          </div>
        </Link>
        <NewsList arrow={<Svg name="arrow-cream" />} cards={articles.map((a) => ({ kind: a.kind, node: <NewsCard key={a.slug} a={a} size="md" /> }))} />
      </Section>
      <StartWith line />
    </>
  );
}
