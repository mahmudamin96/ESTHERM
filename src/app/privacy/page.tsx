import { Legal } from "@/components/Legal";
export const metadata = { title: "Privacy Policy" };
export default function Privacy() {
  return <Legal title={"PRIVACY\nPOLICY"} date="Last Updated: March 15, 2027" blocks={[
    { t: "Privacy Policy Overview", p: "At ATSP, your privacy is paramount. This policy details our data practices to enhance our services and customize your experience." },
    { t: "Information Collection", l: ["Account Information (Name, Email, Contact Details).", "Platform usage analytics.", "Device Specifications (OS, Hardware Configuration, Settings)."] },
    { t: "How We Utilize Your Data", l: ["To refine, support and advance our offerings.", "To tailor and improve user experience.", "To maintain communication and support."] },
    { t: "Data Protection and Storage", l: ["Encrypted data storage on fortified servers.", "Data retention is limited to service provision duration."] },
    { t: "Information Disclosure", l: ["Data shared with trusted third-party partners.", "Anonymized, aggregated data may be shared."] },
    { t: "User Data Management", l: ["Review, modify, or erase personal data.", "Decline personalized advertising.", "Reach out for inquiries."] },
  ]} />;
}
