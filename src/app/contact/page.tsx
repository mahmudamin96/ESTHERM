import type { Metadata } from "next";
import Image from "next/image";
import { DirectContact, Hero, Section } from "@/components/ui";
import { ContactForm } from "@/components/forms";
import { Svg } from "@/components/Svg";

export const metadata: Metadata = { title: "Contact Us", description: "Talk to Estherm engineering, partnerships or investor relations." };

const people = [
  { d: "Product Development", n: "Marcus Lee", r: "Senior Product Manager", m: "engineering@atsp.com", i: 1 },
  { d: "Marketing & Outreach", n: "Sofia Ramirez", r: "Digital Marketing Specialist", m: "partners@atsp.com", i: 2 },
];

export default function Contact() {
  return (
    <>
      <Hero wide img="/img/hero-contact.webp" title="CONTACT US" sub="We are a team of dedicated scientists and engineers, pioneering advancements in engineered polymer systems through dynamic covalent solutions." />
      <Section id="message">
        <div className="contact">
          <div><h2 data-m="lines">Send Us a Message</h2><p className="sub" data-m="up">Choose the type of inquiry and tell us about what you need</p><ContactForm arrow={<Svg name="arrow-cream" />} /></div>
          <DirectContact />
        </div>
      </Section>
      <Section tone="cream">
        <div className="offices">
          <div className="offices-l">
            <div><h2 data-m="lines">Explore Our Office<br />Locations</h2><p className="sub" data-m="up">For specific inquiries, please reach out to our contact representatives at each of our headquarters locations.</p></div>
            <div className="people" data-m="group">
              {people.map((p) => (
                <article key={p.n}>
                  <Image src={`/img/person-${p.i}.webp`} alt="" width={101} height={122} />
                  <div><small>{p.d}</small><h3>{p.n}</h3><p>{p.r}</p></div>
                  <div className="person-b"><a href="#message" aria-label={`Request a call from ${p.n}`}><Svg name="phone" /></a><a href={`mailto:${p.m}`} aria-label={`Email ${p.n}`}><Svg name="mail" /></a></div>
                </article>
              ))}
            </div>
          </div>
          <div className="map" data-m="img"><Image src="/img/map.webp" alt="Map showing the Waller, Texas office" fill sizes="(max-width:900px) 100vw, 680px" />
            <a href="https://www.google.com/maps/search/?api=1&query=19111+FM+362+Waller+Texas+77484" target="_blank" rel="noreferrer">19111 FM 362 Waller, Texas 77484</a></div>
        </div>
      </Section>
    </>
  );
}
