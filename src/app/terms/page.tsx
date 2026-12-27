import { Legal } from "@/components/Legal";
export const metadata = { title: "Terms of Use" };
export default function Terms() {
  return <Legal title={"TERMS OF\nUSE"} date="Last Revised: January 22, 2028" blocks={[
    { t: "Understanding Our Privacy Practices", p: "At Modulabs, safeguarding your privacy is our priority. This policy outlines our commitment to protecting your data while enhancing our services." },
    { t: "Data We Collect", l: ["Account Details (Name, Email, Credentials).", "Usage Patterns on Modulabs.", "Device Information (OS, Model, Configuration)."] },
    { t: "How Your Data Is Used", l: ["To enhance, maintain, and innovate our platform.", "To personalize and optimize user journeys.", "For support, updates, and communication."] },
    { t: "Our Security Measures", l: ["Advanced encryption for data at rest and in transit.", "Limited data retention strictly for service delivery."] },
    { t: "Data Sharing Protocols", l: ["Sharing data with select, vetted partners.", "Sharing anonymized, statistical insights."] },
    { t: "Managing Your Information", l: ["Access, change, or remove your data.", "Opt-out of tailored content.", "Contact us with questions."] },
  ]} />;
}
