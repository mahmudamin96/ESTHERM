import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter, PT_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Motion, Wipe } from "@/components/Motion";
import { Splash } from "@/components/Splash";
import { Svg } from "@/components/Svg";
import { site } from "@/lib/site";

const a1 = localFont({
  variable: "--a1",
  src: [
    { path: "../fonts/AllianceNo1-Regular.woff2", weight: "400" },
    { path: "../fonts/AllianceNo1-Medium.woff2", weight: "500" },
    { path: "../fonts/AllianceNo1-SemiBold.woff2", weight: "600" },
  ],
});
const a2 = localFont({
  variable: "--a2",
  src: [
    { path: "../fonts/AllianceNo2-Regular.woff2", weight: "400" },
    { path: "../fonts/AllianceNo2-Medium.woff2", weight: "500" },
    { path: "../fonts/AllianceNo2-SemiBold.woff2", weight: "600" },
  ],
});
const mono = Geist_Mono({ subsets: ["latin"], variable: "--mono", weight: "300" });
const pt = PT_Sans({ subsets: ["latin"], variable: "--pt", weight: "400" });
const inter = Inter({ subsets: ["latin"], variable: "--inter" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Estherm — We engineer against failure", template: "%s — Estherm" },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", images: ["/img/hero-home.webp"] },
};
export const viewport: Viewport = { themeColor: "#141211" };

/* Runs before first paint: decides on the splash and hides only what is about to animate. Both have a timeout. */
const boot = `(function(){var c=document.documentElement.classList,r=matchMedia('(prefers-reduced-motion: reduce)').matches,s=0;try{s=sessionStorage.getItem('estherm-splash')}catch(e){}
if(r||(s&&!/[?&]splash/.test(location.search)))c.add('no-splash');if(!r)c.add('motion');
setTimeout(function(){c.remove('motion')},5000);
setTimeout(function(){if(!c.contains('no-splash')){c.add('no-splash');dispatchEvent(new Event('splash:done'))}},8000)})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${a1.variable} ${a2.variable} ${inter.variable} ${mono.variable} ${pt.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <noscript><style>{`.splash{display:none!important}`}</style></noscript>
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Splash><Svg name="logo" /></Splash>
        <Nav logo={<Svg name="logo" />} arrow={<Svg name="arrow-menu" />} patterns={{ app: <Svg name="pattern-menu" className="pattern-menu" />, about: <Svg name="pattern-menu-about" className="pattern-menu" /> }} />
        <main id="main">{children}</main>
        <Footer />
        <Wipe><Svg name="logo" /></Wipe>
        <Motion />
      </body>
    </html>
  );
}
