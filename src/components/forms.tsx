"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { gsap, reduced } from "@/lib/gsap";

const MAX_CV = 5 * 1024 * 1024;

/**
 * There is no backend yet. Connect the three forms here (API route, CRM or mail service).
 * Until then nothing is sent anywhere.
 */
async function submit(form: "contact" | "newsletter" | "application", data: FormData) {
  void form; void data;
  await new Promise((r) => setTimeout(r, 500));
}

type Errors = Record<string, string>;
function validate(f: HTMLFormElement): Errors {
  const e: Errors = {};
  for (const el of Array.from(f.elements) as HTMLInputElement[]) {
    if (!el.name || el.validity.valid) continue;
    const v = el.validity;
    e[el.name] = v.valueMissing
      ? el.type === "checkbox" ? "Please accept the terms to continue." : "This field is required."
      : v.typeMismatch && el.type === "email" ? "Enter a valid email address."
      : v.typeMismatch ? "Enter a full URL, starting with https://"
      : v.patternMismatch ? "Enter a valid phone number." : el.validationMessage;
  }
  return e;
}
const focusFirst = (f: HTMLFormElement, e: Errors) => (f.elements.namedItem(Object.keys(e)[0]) as HTMLElement | null)?.focus();

function Field({ label, name, err, textarea, options, ...p }: { label: string; name: string; err: Errors; textarea?: boolean; options?: string[] } & React.InputHTMLAttributes<HTMLInputElement>) {
  const a = { id: `f-${name}`, name, "aria-invalid": !!err[name] || undefined, "aria-describedby": err[name] ? `e-${name}` : undefined };
  return (
    <div className="field">
      <label htmlFor={a.id}>{label}{p.required && " *"}</label>
      {textarea ? <textarea {...a} placeholder={p.placeholder} rows={6} />
        : options ? <select {...a} required={p.required} defaultValue=""><option value="" disabled>{p.placeholder}</option>{options.map((o) => <option key={o}>{o}</option>)}</select>
        : <input {...a} {...p} />}
      {err[name] && <p className="err" id={`e-${name}`}>{err[name]}</p>}
    </div>
  );
}

export function Subscribe({ arrow }: { arrow: ReactNode }) {
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  return (
    <form noValidate className="subscribe" onSubmit={async (e) => {
      e.preventDefault();
      const f = e.currentTarget;
      if (!f.checkValidity()) return setMsg({ ok: false, t: "Enter a valid email address." });
      await submit("newsletter", new FormData(f));
      f.reset(); setMsg({ ok: true, t: "Thank you. You're on the list." });
    }}>
      <div><input type="email" name="email" required placeholder="Enter your email" aria-label="Email address" autoComplete="email" aria-invalid={msg?.ok === false || undefined} /><button aria-label="Subscribe">{arrow}</button></div>
      <p role="status" className={msg?.ok ? "ok" : "err"}>{msg?.t}</p>
    </form>
  );
}

export function ContactForm({ arrow }: { arrow: ReactNode }) {
  const [err, setErr] = useState<Errors>({});
  const [st, setSt] = useState<"idle" | "busy" | "done">("idle");
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget, x = validate(f);
    setErr(x);
    if (Object.keys(x).length) return focusFirst(f, x);
    setSt("busy");
    await submit("contact", new FormData(f));
    f.reset(); setSt("done");
  };
  return (
    <form noValidate className="form" onSubmit={onSubmit}>
      <div className="f2">
        <Field err={err} label="First Name" name="first" placeholder="Full Name" required autoComplete="given-name" />
        <Field err={err} label="Last Name" name="last" placeholder="Last Name" required autoComplete="family-name" />
      </div>
      <Field err={err} label="Subject" name="subject" placeholder="Type your subject" required />
      <Field err={err} label="Message" name="message" placeholder="Tell us about your project" textarea />
      <div>
        <label className="check"><input type="checkbox" name="terms" required aria-invalid={!!err.terms || undefined} /><span>By submitting this application, you agree to our <Link href="/privacy">privacy policy</Link> and <Link href="/terms">terms of service</Link>.</span></label>
        {err.terms && <p className="err">{err.terms}</p>}
      </div>
      <button className="btn" disabled={st === "busy"}><span>{st === "busy" ? "Sending…" : "Send"}</span><span className="btn-arrow">{arrow}{arrow}</span></button>
      <p role="status" className="ok">{st === "done" && "Thank you. Your message has been received."}</p>
    </form>
  );
}

export function ApplyModal({ job, arrow, upload, success }: { job: string; arrow: ReactNode; upload: ReactNode; success: ReactNode }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [err, setErr] = useState<Errors>({});
  const [st, setSt] = useState<"form" | "busy" | "done">("form");
  const [file, setFile] = useState("");
  const [over, setOver] = useState(false);

  const show = () => {
    setSt("form"); setErr({}); setFile("");
    dlg.current!.showModal();
    if (!reduced()) gsap.fromTo(dlg.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "expo.out", clearProps: "transform" });
  };
  const close = () => {
    if (reduced()) return dlg.current!.close();
    gsap.to(dlg.current, { y: 30, opacity: 0, duration: 0.25, ease: "power2.in", onComplete: () => dlg.current?.close() });
  };
  useEffect(() => {
    if (st === "done" && !reduced()) gsap.from(".submitted > *", { y: 24, opacity: 0, scale: 0.9, stagger: 0.09, ease: "back.out(1.6)" });
  }, [st]);

  const check = (f?: File) => {
    if (!f) return "This field is required.";
    if (!/\.(pdf|docx?)$/i.test(f.name)) return "Upload a PDF, DOC or DOCX file.";
    if (f.size > MAX_CV) return "The file is larger than 5MB.";
    return "";
  };
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget, x = validate(f);
    const cv = check((f.elements.namedItem("cv") as HTMLInputElement).files?.[0]);
    if (cv) x.cv = cv; else delete x.cv;
    setErr(x);
    if (Object.keys(x).length) return focusFirst(f, x);
    setSt("busy");
    await submit("application", new FormData(f));
    setSt("done");
  };

  return (
    <>
      <button type="button" className="btn" onClick={show}><span>Apply Now</span><span className="btn-arrow">{arrow}{arrow}</span></button>
      <dialog ref={dlg} className={`apply ${st === "done" ? "small" : ""}`} data-lenis-prevent aria-label={`Apply for ${job}`}
        onCancel={(e) => { e.preventDefault(); close(); }} onClick={(e) => { if (e.target === dlg.current) close(); }}>
        {st === "done" ? (
          <div className="submitted">
            <span className="halo">{success}</span>
            <h2>Application Submitted</h2>
            <p>Thank you for your interest in the {job} position at Estherm. We are currently reviewing applications and will contact you within 5-7 days, if you are selected for an interview.</p>
            <button type="button" className="btn" onClick={close}><span>Continue</span><span className="btn-arrow">{arrow}{arrow}</span></button>
          </div>
        ) : (
          <form noValidate className="form light" onSubmit={onSubmit}>
            <header><div><h2>Apply for Position</h2><p className="red">{job}</p></div><button type="button" className="x" aria-label="Close" onClick={close} /></header>
            <h3>Personal Information</h3>
            <div className="f2"><Field err={err} label="First Name" name="first" placeholder="Full Name" required autoComplete="given-name" /><Field err={err} label="Last Name" name="last" placeholder="Last Name" required autoComplete="family-name" /></div>
            <h3>Contact Information</h3>
            <div className="f2"><Field err={err} label="Email Address" name="email" type="email" placeholder="john@gmail.com" required autoComplete="email" /><Field err={err} label="Phone Number" name="phone" type="tel" pattern="[\+\(\)0-9 .\-]{7,}" placeholder="+1 (XXX) XXX-XXXX" required autoComplete="tel" /></div>
            <h3>Professional Links</h3>
            <div className="f2"><Field err={err} label="LinkedIn Profile URL" name="linkedin" type="url" placeholder="https://linkedin.com/in/johndoe" /><Field err={err} label="Portfolio/Website" name="site" type="url" placeholder="https://yourportfolio.com" /></div>
            <h3>Experience</h3>
            <div className="f2"><Field err={err} label="Current Company" name="company" placeholder="Acme Inc." autoComplete="organization" /><Field err={err} label="Years of Experience" name="years" placeholder="Select experience" required options={["0–2 years", "3–5 years", "6–10 years", "10+ years"]} /></div>
            <h3>Resume/CV</h3>
            <div className="field">
              <label htmlFor="f-cv">Upload CV *</label>
              <div className={`drop ${over ? "over" : ""}`} onDragOver={() => setOver(true)} onDragLeave={() => setOver(false)} onDrop={() => setOver(false)}>
                <input id="f-cv" name="cv" type="file" accept=".pdf,.doc,.docx" aria-invalid={!!err.cv || undefined} onChange={(e) => {
                  const f = e.target.files?.[0]; setFile(f?.name ?? ""); setErr({ ...err, cv: f ? check(f) : "" });
                }} />
                {upload}<p>{file || <>Click to upload or drag and drop<br />PDF, DOC, DOCX (Max 5MB)</>}</p>
              </div>
              {err.cv && <p className="err">{err.cv}</p>}
            </div>
            <h3>Cover Letter (Optional)</h3>
            <Field err={err} label="Tell us why you’re a good fit" name="cover" textarea placeholder="Share your story, relevant experience, and why you're excited about this opportunity..." />
            <h3>Additional Information</h3>
            <div className="f2"><Field err={err} label="How did you hear about us?" name="source" placeholder="Select an option" options={["LinkedIn", "Referral", "Estherm website", "Event", "Other"]} /><Field err={err} label="Earliest Start date" name="startdate" type="date" /></div>
            <div className="center"><button className="btn" disabled={st === "busy"}><span>{st === "busy" ? "Submitting…" : "Submit Application"}</span><span className="btn-arrow">{arrow}{arrow}</span></button></div>
            <p className="center muted">By submitting this application, you agree to our privacy policy and terms of service.</p>
          </form>
        )}
      </dialog>
    </>
  );
}
