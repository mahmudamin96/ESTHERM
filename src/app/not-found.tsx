import { Btn } from "@/components/ui";
import { Svg } from "@/components/Svg";
export const metadata = { title: "Page Not Found" };
export default function NotFound() {
  return (
    <section className="nf"><Svg name="barcode-404" /><p className="nf-e" aria-label="Error">{[..."ERROR"].map((c, i) => <span key={i} aria-hidden>{c}</span>)}</p><h1>Page Not Found</h1><Btn href="/">Go to Home</Btn></section>
  );
}
