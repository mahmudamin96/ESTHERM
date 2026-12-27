import { nl } from "./ui";
export function Legal({ title, date, blocks }: { title: string; date: string; blocks: { t: string; p?: string; l?: string[] }[] }) {
  return (
    <section className="sec dark legal"><div className="wrap legal-grid">
      <h1 className="h2" data-hero-title>{nl(title)}</h1>
      <div><p className="date" data-hero-item>{date}</p>
        {blocks.map((b) => <section key={b.t} data-m="up"><h2>{b.t}</h2>{b.p && <p>{b.p}</p>}{b.l && <ul>{b.l.map((x) => <li key={x}>{x}</li>)}</ul>}</section>)}</div>
    </div></section>
  );
}
