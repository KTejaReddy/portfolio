import type { Metadata } from "next";
import { Barlow_Condensed, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { getSiteUrl } from "@/lib/siteUrl";
import { GlobalShadowStage } from "@/components/shadow/GlobalShadowStage";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Katta Teja Reddy · Software Engineer & Systems Builder",
    template: "%s | Katta Teja Reddy",
  },
  description:
    "Personal portfolio of Katta Teja Reddy featuring 18 systems across AI automation, cybersecurity, SaaS, web platforms, 3D development, and games.",
  keywords: [
    "Katta Teja Reddy",
    "Teja",
    "Software Engineer",
    "Systems Builder",
    "AI Engineering",
    "Cybersecurity",
    "SaaS",
  ],
  authors: [{ name: "Katta Teja Reddy" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Katta Teja Reddy · Software Engineer & Systems Builder",
    description:
      "18 systems across AI automation, web development, SaaS, cybersecurity, and interactive 3D.",
    siteName: "Katta Teja Reddy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Katta Teja Reddy · Software Engineer & Systems Builder",
    description:
      "18 systems across AI automation, web development, SaaS, cybersecurity, and interactive 3D.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${barlowCondensed.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-[#070709] text-[#f5f5f7] antialiased selection:bg-[#E11D48]/35 selection:text-[#f5f5f7]">
        <GlobalShadowStage />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
